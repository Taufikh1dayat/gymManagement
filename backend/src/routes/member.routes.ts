import { Router } from 'express';
import { MemberController } from '../controllers/member.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import { createMemberSchema, updateMemberSchema, getMemberByIdSchema } from '../validators/member.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.get('/', requireRoles(Role.ADMIN, Role.STAFF), MemberController.getAll);
router.post('/', requireRoles(Role.ADMIN, Role.STAFF), validateRequest(createMemberSchema), MemberController.create);
router.get('/:id', validateRequest(getMemberByIdSchema), MemberController.getById);
router.patch('/:id', validateRequest(updateMemberSchema), MemberController.update);
router.delete('/:id', requireRoles(Role.ADMIN), validateRequest(getMemberByIdSchema), MemberController.delete);

export default router;
