-- CreateTable
CREATE TABLE `movie` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tmdbId` INTEGER NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `originalTitle` VARCHAR(191) NOT NULL,
    `originalLanguage` VARCHAR(191) NOT NULL,
    `overview` VARCHAR(191) NOT NULL,
    `posterPath` VARCHAR(191) NOT NULL,
    `backdropPath` VARCHAR(191) NOT NULL,
    `releaseDate` DATETIME(3) NOT NULL,
    `popularity` DOUBLE NOT NULL,
    `voteAverage` DOUBLE NOT NULL,
    `voteCount` INTEGER NOT NULL,
    `genreIds` VARCHAR(191) NOT NULL,
    `adult` BOOLEAN NOT NULL,
    `video` BOOLEAN NOT NULL,

    UNIQUE INDEX `movie_tmdbId_key`(`tmdbId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `popular_movies` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tmdb_id` INTEGER NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `original_title` VARCHAR(255) NOT NULL,
    `overview` TEXT NULL,
    `release_date` VARCHAR(20) NULL,
    `poster_path` VARCHAR(255) NULL,
    `backdrop_path` VARCHAR(255) NULL,
    `popularity` DOUBLE NULL,
    `vote_average` DOUBLE NULL,
    `vote_count` INTEGER NULL,
    `adult` BOOLEAN NOT NULL DEFAULT false,
    `original_language` VARCHAR(10) NULL,
    `video` BOOLEAN NOT NULL DEFAULT false,
    `genre_ids` TEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `popular_movies_tmdb_id_key`(`tmdb_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
