import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LikesService } from './like.service';
import LikesSchema from '../../schemas/Like.model';

@Module({
	imports: [
		MongooseModule.forFeature([
			{
				name: 'Like',
				schema: LikesSchema,
			},
		]),
	],
	providers: [LikesService],
	exports: [LikesService],
})
export class LikeModule {}
