import {sql} from 'drizzle-orm';
import {sqliteTable,integer,text,index,uniqueIndex,check} from 'drizzle-orm/sqlite-core';
export function defineLocalChangeSchema(people,getTask){
 const localChangeSubmissions=sqliteTable('local_change_submissions',{
  id:integer('id').primaryKey({autoIncrement:true}),taskId:integer('task_id').references(()=>getTask().id),taskVersion:integer('task_version'),personId:integer('person_id').notNull().references(()=>people.id),kind:text('kind').notNull(),recordId:integer('record_id'),
  baseJson:text('base_json').notNull(),proposedJson:text('proposed_json').notNull(),submittedBy:text('submitted_by').notNull(),submitterNote:text('submitter_note').notNull(),
  status:text('status').notNull().default('pending'),parentId:integer('parent_id').references(()=>localChangeSubmissions.id),requestKey:text('request_key').notNull(),publishedRecordId:integer('published_record_id'),createdAt:text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
 },t=>[index('idx_local_change_task').on(t.taskId,t.id),index('idx_local_changes_queue').on(t.status,t.id),index('idx_local_changes_author').on(t.submittedBy,t.id),uniqueIndex('idx_local_changes_request').on(t.submittedBy,t.requestKey),uniqueIndex('idx_local_changes_parent').on(t.parentId),check('ck_local_change_kind',sql`${t.kind} IN ('profile','office-role','candidate-role')`),check('ck_local_change_status',sql`${t.status} IN ('pending','approved','needs_changes','rejected','withdrawn')`),check('ck_local_change_json',sql`json_valid(${t.baseJson}) AND json_valid(${t.proposedJson})`),check('ck_local_change_profile_id',sql`${t.kind} != 'profile' OR ${t.recordId} = ${t.personId}`)]);
 const localChangeReviews=sqliteTable('local_change_reviews',{
  submissionId:integer('submission_id').primaryKey().references(()=>localChangeSubmissions.id),action:text('action').notNull(),reviewedBy:text('reviewed_by').notNull(),reviewNote:text('review_note').notNull().default(''),reviewedAt:text('reviewed_at').notNull().default(sql`CURRENT_TIMESTAMP`),guard:integer('guard').notNull(),
 },t=>[check('ck_local_review_guard',sql`${t.guard}=1`),check('ck_local_review_action',sql`${t.action} IN ('approved','needs_changes','rejected','withdrawn')`)]);
 return {localChangeSubmissions,localChangeReviews};
}
