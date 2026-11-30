import {sql} from 'drizzle-orm';
import {sqliteTable,integer,text,index,uniqueIndex,check} from 'drizzle-orm/sqlite-core';
export function defineVolunteerWorkspaceSchema(people,submissions){
 const tasks=sqliteTable('local_volunteer_tasks',{
 id:integer('id').primaryKey({autoIncrement:true}),personId:integer('person_id').notNull().references(()=>people.id),kind:text('kind').notNull(),recordId:integer('record_id'),owner:text('owner').notNull(),status:text('status').notNull().default('in_progress'),baseJson:text('base_json').notNull(),draftJson:text('draft_json').notNull(),draftNote:text('draft_note').notNull().default(''),version:integer('version').notNull().default(1),submissionId:integer('submission_id').references(()=>submissions.id),createdAt:text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),updatedAt:text('updated_at').notNull().default(sql`CURRENT_TIMESTAMP`),
 },t=>[uniqueIndex('idx_local_task_claim').on(t.personId,t.kind,sql`COALESCE(${t.recordId},0)`).where(sql`${t.status} IN ('in_progress','submitted')`),index('idx_local_task_owner').on(t.owner,t.id),check('ck_local_task_kind',sql`${t.kind} IN ('profile','office-role','candidate-role')`),check('ck_local_task_status',sql`${t.status} IN ('in_progress','submitted','published','closed','released')`),check('ck_local_task_json',sql`json_valid(${t.baseJson}) AND json_valid(${t.draftJson})`),check('ck_local_task_version',sql`${t.version}>0`)]);
 const help=sqliteTable('local_task_help',{
 id:integer('id').primaryKey({autoIncrement:true}),taskId:integer('task_id').notNull().references(()=>tasks.id),question:text('question').notNull(),requestedBy:text('requested_by').notNull(),createdAt:text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),answer:text('answer'),answeredBy:text('answered_by'),answeredAt:text('answered_at'),
 },t=>[uniqueIndex('idx_local_task_open_help').on(t.taskId).where(sql`${t.answeredAt} IS NULL`)]);
 return {localVolunteerTasks:tasks,localTaskHelp:help};
}
