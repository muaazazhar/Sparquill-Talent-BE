import { NotFoundException } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { RoleSlug } from '../../common/enums';

// Regression: reports hold a company's hiring analytics. A recruiter must only
// see/read/delete reports they generated; admins see all.
describe('ReportsService scoping', () => {
  const report = { id: 'r1', name: 'Nimbus', generatedBy: 'rec1' };

  const makeService = (stored: any = report) => {
    const prisma = {
      report: {
        findUnique: jest.fn().mockResolvedValue(stored),
        findMany: jest.fn().mockResolvedValue([]),
        count: jest.fn().mockResolvedValue(0),
        delete: jest.fn().mockResolvedValue(stored),
      },
    };
    return { service: new ReportsService(prisma as any), prisma };
  };

  const recruiter1 = { id: 'rec1', role: RoleSlug.RECRUITER } as any;
  const recruiter2 = { id: 'rec2', role: RoleSlug.RECRUITER } as any;
  const admin = { id: 'a1', role: RoleSlug.ADMIN } as any;

  it('filters a recruiter list to their own reports', async () => {
    const { service, prisma } = makeService();
    await service.findAll({} as any, recruiter1);
    expect(prisma.report.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ generatedBy: 'rec1' }),
      }),
    );
  });

  it('does not scope an admin list', async () => {
    const { service, prisma } = makeService();
    await service.findAll({} as any, admin);
    const where = prisma.report.findMany.mock.calls[0][0].where;
    expect(where.generatedBy).toBeUndefined();
  });

  it("hides another recruiter's report as not-found", async () => {
    const { service } = makeService();
    await expect(service.findOne('r1', recruiter2)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('lets the owner read their report, and blocks cross-recruiter delete', async () => {
    const a = makeService();
    await expect(a.service.findOne('r1', recruiter1)).resolves.toMatchObject({
      id: 'r1',
    });
    const b = makeService();
    await expect(b.service.remove('r1', recruiter2)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(b.prisma.report.delete).not.toHaveBeenCalled();
  });
});
