import { CommentSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Post from '#models/post'
import User from '#models/user'

export default class Comment extends CommentSchema {
    @belongsTo(() => Post)
    declare post: BelongsTo<typeof Post>

    @belongsTo(() => User)
    declare user: BelongsTo<typeof User>
}