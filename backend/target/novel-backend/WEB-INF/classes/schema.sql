DROP TABLE IF EXISTS chapter_draft;
DROP TABLE IF EXISTS novel_project;

CREATE TABLE novel_project (
    id BIGINT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    genre VARCHAR(50) NOT NULL,
    target_words INT NOT NULL,
    logline VARCHAR(255) NOT NULL,
    theme VARCHAR(255) NOT NULL,
    audience VARCHAR(100) NOT NULL,
    summary CLOB NOT NULL,
    highlights CLOB NOT NULL
);

CREATE TABLE chapter_draft (
    id BIGINT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    chapter_index INT NOT NULL,
    chapter_title VARCHAR(100) NOT NULL,
    synopsis VARCHAR(255) NOT NULL,
    content CLOB NOT NULL,
    FOREIGN KEY (project_id) REFERENCES novel_project (id)
);
