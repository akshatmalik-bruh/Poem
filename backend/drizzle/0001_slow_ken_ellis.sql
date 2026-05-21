CREATE INDEX `comment_created_at_index` ON `comments` (`created_at`);--> statement-breakpoint
CREATE INDEX `comment_poem_id_index` ON `comments` (`poem_id`);--> statement-breakpoint
CREATE INDEX `comment_user_id_index` ON `comments` (`user_id`);--> statement-breakpoint
CREATE INDEX `follower_id_index` ON `follows` (`follower_id`);--> statement-breakpoint
CREATE INDEX `following_id_index` ON `follows` (`following_id`);--> statement-breakpoint
CREATE INDEX `like_created_at_index` ON `likes` (`created_at`);--> statement-breakpoint
CREATE INDEX `like_poem_id_index` ON `likes` (`poem_id`);--> statement-breakpoint
CREATE INDEX `like_user_id_index` ON `likes` (`user_id`);--> statement-breakpoint
CREATE INDEX `poem_created_at_index` ON `poems` (`created_at`);--> statement-breakpoint
CREATE INDEX `poem_user_id_index` ON `poems` (`user_id`);