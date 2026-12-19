import { CompaniesService } from './companies.service';
import { RoleSlug } from '../../common/enums';

// Regression: a recruiter must not be able to create a company that is already
// verified. Only admins may set isVerified.
describe('CompaniesService.create isVerified gating', () => {
  const makeService = () => {
    const created: any[] = [];
    const prisma = {
      company: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn((args: any) => {
          created.push(args.data);
          return Promise.resolve({ id: 'c1', ...args.data });
        }),
      },
    };
    return { service: new CompaniesService(prisma as any), created };
  };

  it('ignores isVerified from a recruiter', async () => {
    const { service, created } = makeService();
    await service.create({ name: 'Acme', isVerified: true } as any, {
      id: 'u1',
      role: RoleSlug.RECRUITER,
    } as any);
    expect(created[0].isVerified).toBe(false);
  });

  it('ignores isVerified when there is no actor', async () => {
    const { service, created } = makeService();
    await service.create({ name: 'Acme', isVerified: true } as any);
    expect(created[0].isVerified).toBe(false);
  });

  it('honours isVerified from an admin', async () => {
    const { service, created } = makeService();
    await service.create({ name: 'Acme', isVerified: true } as any, {
      id: 'admin',
      role: RoleSlug.ADMIN,
    } as any);
    expect(created[0].isVerified).toBe(true);
  });
});
