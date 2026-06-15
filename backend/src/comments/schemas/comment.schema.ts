import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({
  timestamps: true,
})
export class Comment {

  @Prop({
    required: true,
  })
  postId: string;

  @Prop({
    required: true,
  })
  name: string;

  @Prop({
    required: true,
  })
  email: string;

  @Prop({
    required: true,
  })
  body: string;
}

export const CommentSchema =
  SchemaFactory.createForClass(Comment);