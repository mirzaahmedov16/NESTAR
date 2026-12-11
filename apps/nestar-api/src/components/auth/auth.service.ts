import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { Member } from '../../libs/dto/member/member';
import { T } from '../../libs/types/common';
import { JwtService } from '@nestjs/jwt';
import { shapeIntoMongoObjectId } from '../../libs/config';
import { Message } from '../../libs/enums/common.enum';

@Injectable()
export class AuthService {
	constructor(private jwtService: JwtService) {}

	public async hashPassword(memberPassword: string): Promise<string> {
		const salt = await bcrypt.genSalt();
		return await bcrypt.hash(memberPassword, salt);
	}

	public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
		return await bcrypt.compare(password, hashedPassword);
	}

	public async createToken(member: Member): Promise<string> {
		const payload: T = {};
		const rawMember = member as Record<string, any>;
		const source: Record<string, any> = rawMember['_doc'] ? rawMember['_doc'] : rawMember;

		Object.keys(source).forEach((ele) => {
			payload[`${ele}`] = source[ele];
		});
		delete payload.memberPassword;

		return await this.jwtService.signAsync(payload);
	}
	public async verifyToken(token: string): Promise<Member> {
		try {
			const member = await this.jwtService.verifyAsync(token);
			member._id = shapeIntoMongoObjectId(member._id);
			return member;
		} catch {
			throw new UnauthorizedException(Message.NOT_AUTHENTICATED);
		}
	}
}
