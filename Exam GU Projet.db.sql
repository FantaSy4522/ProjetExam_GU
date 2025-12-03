BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "Course_Users" (
	"course_id"	INT,
	"user_id"	INT,
	PRIMARY KEY("course_id","user_id"),
	FOREIGN KEY("course_id") REFERENCES "Courses"("course_id"),
	FOREIGN KEY("user_id") REFERENCES "Users"("user_id")
);
CREATE TABLE IF NOT EXISTS "Courses" (
	"course_id"	INT,
	"course_name"	VARCHAR(100) NOT NULL,
	"course_code"	Varchar(100) NOT NULL,
	PRIMARY KEY("course_id")
);
CREATE TABLE IF NOT EXISTS "Exam_Questions" (
	"exam_id"	INT,
	"question_id"	INT,
	PRIMARY KEY("exam_id","question_id"),
	FOREIGN KEY("exam_id") REFERENCES "Exams"("exam_id"),
	FOREIGN KEY("question_id") REFERENCES "Questions"("question_id")
);
CREATE TABLE IF NOT EXISTS "Exams" (
	"exam_id"	INT,
	"course_id"	INT,
	"teacher_id"	INT,
	"title"	VARCHAR(100),
	"grading_scheme"	TEXT,
	"available_from"	DATETIME,
	"available_to"	DATETIME,
	"duration_minutes"	INT,
	"published"	BOOLEAN DEFAULT FALSE,
	PRIMARY KEY("exam_id"),
	FOREIGN KEY("course_id") REFERENCES "Courses"("course_id"),
	FOREIGN KEY("teacher_id") REFERENCES "Users"("user_id")
);
CREATE TABLE IF NOT EXISTS "Logs" (
	"log_id"	INT,
	"user_id"	INT,
	"action"	VARCHAR(255),
	"timestamp"	DATETIME,
	PRIMARY KEY("log_id"),
	FOREIGN KEY("user_id") REFERENCES "Users"("user_id")
);
CREATE TABLE IF NOT EXISTS "QuestionTypes" (
	"type_id"	INTEGER,
	"type_name"	TEXT NOT NULL UNIQUE,
	PRIMARY KEY("type_id")
);
CREATE TABLE IF NOT EXISTS "Questions" (
	"question_id"	INTEGER,
	"question_type_id"	INTEGER,
	"content"	TEXT NOT NULL,
	"correct_answer"	TEXT,
	PRIMARY KEY("question_id"),
	FOREIGN KEY("question_type_id") REFERENCES "QuestionTypes"("type_id")
);
CREATE TABLE IF NOT EXISTS "Responses" (
	"response_id"	INT,
	"attempt_id"	INT,
	"question_id"	INT,
	"answer"	TEXT,
	"timestamp"	DATETIME,
	PRIMARY KEY("response_id"),
	FOREIGN KEY("attempt_id") REFERENCES "Student_Exams"("attempt_id"),
	FOREIGN KEY("question_id") REFERENCES "Questions"("question_id")
);
CREATE TABLE IF NOT EXISTS "Results" (
	"result_id"	INT,
	"attempt_id"	INT,
	"score"	DECIMAL(5, 2),
	"published"	BOOLEAN DEFAULT FALSE,
	PRIMARY KEY("result_id"),
	FOREIGN KEY("attempt_id") REFERENCES "Student_Exams"("attempt_id")
);
CREATE TABLE IF NOT EXISTS "Roles" (
	"role_id"	INT,
	"role_name"	VARCHAR(50) NOT NULL UNIQUE,
	PRIMARY KEY("role_id")
);
CREATE TABLE IF NOT EXISTS "Student_Exams" (
	"attempt_id"	INT,
	"student_id"	INT,
	"exam_id"	INT,
	"start_time"	DATETIME,
	"end_time"	DATETIME,
	"submitted"	BOOLEAN DEFAULT FALSE,
	PRIMARY KEY("attempt_id"),
	FOREIGN KEY("exam_id") REFERENCES "Exams"("exam_id"),
	FOREIGN KEY("student_id") REFERENCES "Users"("user_id")
);
CREATE TABLE IF NOT EXISTS "Users" (
	"user_id"	INTEGER,
	"username"	VARCHAR(50) NOT NULL UNIQUE,
	"password_hash"	VARCHAR(255) NOT NULL,
	"salt"	VARCHAR(255),
	"role_id"	INTEGER,
	PRIMARY KEY("user_id"),
	FOREIGN KEY("role_id") REFERENCES "Roles"("role_id")
);
COMMIT;
