import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Comment } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {

  constructor(
    @InjectModel(Comment.name)
    private commentModel: Model<any>,
  ) {}

  async findByPost(postId: string) {
    return this.commentModel.find({ postId });
  }

  async create(dto: CreateCommentDto) {
    return this.commentModel.create(dto);
  }

  async remove(id: string) {
    return this.commentModel.findByIdAndDelete(id);
  }
}