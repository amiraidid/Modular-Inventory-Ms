import { UserRole } from "@prisma/client";
import { prisma } from "../src/shared/database/prisma";
import { ROLE_DEFAULT_PERMISSIONS } from "../src/shared/config/role-permissions";
import { Role } from "../src/shared/enums/user.enum";

const userRoleToAppRole: Record<UserRole, Role> = {
  ADMIN: Role.ADMIN,
  MANAGER: Role.MANAGER,
  CLERK: Role.CLERK,
};

async function main() {
  const prismaRoles = Object.values(UserRole) as UserRole[];

  for (const prismaRole of prismaRoles) {
    const appRole = userRoleToAppRole[prismaRole];
    const permissions = ROLE_DEFAULT_PERMISSIONS[appRole];

    await prisma.user.updateMany({
      where: {
        role: prismaRole,
        permissions: { equals: [] },
      },
      data: {
        permissions,
      },
    });
  }
}

main()
  .catch((err) => {
    console.error("Error seeding default role permissions", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
