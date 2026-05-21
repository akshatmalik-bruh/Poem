import { int, sqliteTable, text , uniqueIndex , index} from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  username: text().notNull().unique(),
  
  email: text().notNull().unique(),
  password : text().notNull(),
  bio : text(),
  created_at: int({mode : "timestamp"}).notNull(),
  updated_at: int({mode : "timestamp"}).notNull(),
  profile_picture : text(),
});

export const poemsTable = sqliteTable("poems", {
    id: int().primaryKey({ autoIncrement: true }),
    user_id : int().references(() => usersTable.id).notNull(),
    title : text().notNull(),
    content : text().notNull(),
    created_at: int({mode : "timestamp"}).notNull(),
    updated_at: int({mode : "timestamp"}).notNull(),
    likes_count : int().notNull().default(0),
    comments_count : int().notNull().default(0),

},(table) => ({
    created_at_index: index("poem_created_at_index").on(table.created_at),
    user_id_index: index("poem_user_id_index").on(table.user_id),
}));

export const commentsTable = sqliteTable("comments", {
    id: int().primaryKey({ autoIncrement: true }),
    poem_id : int().references(() => poemsTable.id).notNull(),
    user_id : int().references(() => usersTable.id).notNull(),
    content : text().notNull(),
    created_at: int({mode : "timestamp"}).notNull(),
    updated_at: int({mode : "timestamp"}).notNull(),
},( table ) => ({
    created_at_index: index("comment_created_at_index").on(table.created_at),
    poem_id_index: index("comment_poem_id_index").on(table.poem_id),
    user_id_index: index("comment_user_id_index").on(table.user_id),
})
);

export const likesTable = sqliteTable("likes", {
    id: int().primaryKey({ autoIncrement: true }),
    poem_id : int().references(() => poemsTable.id).notNull(),
    user_id : int().references(() => usersTable.id).notNull(),
    
    created_at: int({mode : "timestamp"}).notNull(),
    

},  (table) => ({
    uniqueLike: uniqueIndex("unique_like")
      .on(table.poem_id, table.user_id),
    created_at_index: index("like_created_at_index").on(table.created_at),
    poem_id_index: index("like_poem_id_index").on(table.poem_id),
    user_id_index: index("like_user_id_index").on(table.user_id),
  }));

export const followsTable = sqliteTable("follows", {

  id: int().primaryKey({ autoIncrement: true }),

  follower_id: int()
    .references(() => usersTable.id)
    .notNull(),

  following_id: int()
    .references(() => usersTable.id)
    .notNull(),

  created_at: int({mode : "timestamp"}).notNull(),
},
  (table) => ({
    uniqueFollow: uniqueIndex("unique_follow")
      .on(table.follower_id, table.following_id),
    follower_id_index: index("follower_id_index").on(table.follower_id),
    following_id_index: index("following_id_index").on(table.following_id),
  }))


