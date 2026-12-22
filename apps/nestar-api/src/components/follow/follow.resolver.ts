import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import type { ObjectId } from 'mongoose';
import { FollowService } from './follow.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import { WithoutGuard } from '../auth/guards/without.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { Follower, Followers, Followings } from '../../libs/dto/follow/follow';
import { FollowInquiry } from '../../libs/dto/follow/follow.input';
import { shapeIntoMongoObjectId } from '../../libs/config';

@Resolver()
export class FollowResolver {
    constructor(private readonly followService: FollowService) {}

    @UseGuards(AuthGuard) 
    @Mutation(() => Follower)
    public async subscribe(
        @Args('input') input: string,
        @AuthMember('_id') memberId: ObjectId,
    ): Promise<Follower> {
        console.log('Mutation: subscribe');
        const followingId = shapeIntoMongoObjectId(input);
        return await this.followService.subscribe(memberId, followingId);
    }

    @UseGuards(AuthGuard)
    @Mutation(() => Follower)
    public async unsubscribe(
        @Args('input') input: string,
        @AuthMember('_id') memberId: ObjectId,
    ): Promise<Follower> {
        console.log('Mutation: unsubscribe');
        const followingId = shapeIntoMongoObjectId(input);
        return await this.followService.unsubscribe(memberId, followingId);
    }

    @UseGuards(WithoutGuard)
    @Query(() => Followings)
    public async getMemberFollowings(
        @Args('input') input: FollowInquiry,
        @AuthMember('_id') memberId: ObjectId,
    ): Promise<Followings> {
        console.log('Query: getMemberFollowings');
        return await this.followService.getMemberFollowings(memberId, input);
    }

    @UseGuards(WithoutGuard)
    @Query(() => Followers)
    public async getMemberFollowers(
        @Args('input') input: FollowInquiry,
        @AuthMember('_id') memberId: ObjectId,
    ): Promise<Followers> {
        console.log('Query: getMemberFollowers');
        return await this.followService.getMemberFollowers(memberId, input);
    }
}
