CREATE DATABASE IF NOT EXISTS wspeedrun_auth;
USE wspeedrun_auth;

CREATE TABLE IF NOT EXISTS users (
  user_id  VARCHAR(36)  NOT NULL PRIMARY KEY,
  username VARCHAR(55)  NOT NULL,
  email    VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  country  VARCHAR(55)  NOT NULL,
  role     VARCHAR(25)  NOT NULL DEFAULT 'USER'
);

-- GAME SERVICE DATABASE

CREATE DATABASE IF NOT EXISTS wspeedrun_game;
USE wspeedrun_game;

CREATE TABLE IF NOT EXISTS games (
  game_id     VARCHAR(36)  NOT NULL PRIMARY KEY,
  game_name   VARCHAR(255) NOT NULL,
  description VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS run_categories (
  run_category_id   VARCHAR(36)  NOT NULL PRIMARY KEY,
  game_id           VARCHAR(36)  NOT NULL,
  run_category_name VARCHAR(255) NOT NULL,
  CONSTRAINT fk_run_categories_game
    FOREIGN KEY (game_id) REFERENCES games(game_id)
    ON DELETE CASCADE
);

-- RUN SERVICE DATABASE

CREATE DATABASE IF NOT EXISTS wspeedrun_run;
USE wspeedrun_run;

CREATE TABLE IF NOT EXISTS runs (
  run_id          VARCHAR(36)  NOT NULL PRIMARY KEY,
  run_category_id VARCHAR(36)  NOT NULL,
  user_id         VARCHAR(36)  NOT NULL,
  vod_url         VARCHAR(255) NOT NULL,
  run_duration    BIGINT       NOT NULL,
  submitted_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  verified_at     DATETIME     NULL,
  status          VARCHAR(25)  NOT NULL DEFAULT 'PENDING'
);

CREATE TABLE IF NOT EXISTS comments (
  comment_id VARCHAR(36)  NOT NULL PRIMARY KEY,
  run_id     VARCHAR(36)  NOT NULL,
  user_id    VARCHAR(36)  NOT NULL,
  comment    VARCHAR(255) NOT NULL,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comments_run
    FOREIGN KEY (run_id) REFERENCES runs(run_id)
    ON DELETE CASCADE
);
