-- Generated from https://www.multistate.us/elections/results/new-hampshire-2026
-- Source dataset generated at 2026-11-09T17:36:18.546533Z.
-- Called races are recorded; unresolved contests are intentionally unchanged.

ALTER TABLE d1_person_candidate_roles ADD COLUMN election_outcome TEXT;

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1036,
    total_contest_votes = 2008,
    winning_margin_votes = 64,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 227
  AND person_id = 600
  AND filer_entity_number = '243637'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 972,
    total_contest_votes = 2008,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 287
  AND person_id = 170
  AND filer_entity_number = '243638'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1643,
    total_contest_votes = 6957,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 35
  AND person_id = 448
  AND filer_entity_number = '243684'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1866,
    total_contest_votes = 6957,
    winning_margin_votes = 200,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 274
  AND person_id = 638
  AND filer_entity_number = '243702'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1782,
    total_contest_votes = 6957,
    winning_margin_votes = 116,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 697
  AND person_id = 272
  AND filer_entity_number = '720404184'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1666,
    total_contest_votes = 6957,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 700
  AND person_id = 995
  AND filer_entity_number = '768665586'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1662,
    total_contest_votes = 3238,
    winning_margin_votes = 86,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 332
  AND person_id = 690
  AND filer_entity_number = '743266537'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1576,
    total_contest_votes = 3238,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 701
  AND person_id = 996
  AND filer_entity_number = '816463244'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1463,
    total_contest_votes = 3165,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 333
  AND person_id = 691
  AND filer_entity_number = '279643834'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1702,
    total_contest_votes = 3165,
    winning_margin_votes = 239,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 702
  AND person_id = 997
  AND filer_entity_number = '749463482'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2200,
    total_contest_votes = 14925,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 342
  AND person_id = 700
  AND filer_entity_number = '140324532'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2227,
    total_contest_votes = 14925,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 343
  AND person_id = 701
  AND filer_entity_number = '293583028'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2069,
    total_contest_votes = 14925,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 341
  AND person_id = 699
  AND filer_entity_number = '297801461'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2730,
    total_contest_votes = 14925,
    winning_margin_votes = 503,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 710
  AND person_id = 99
  AND filer_entity_number = '392244764'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2732,
    total_contest_votes = 14925,
    winning_margin_votes = 505,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 711
  AND person_id = 173
  AND filer_entity_number = '995909470'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2967,
    total_contest_votes = 14925,
    winning_margin_votes = 740,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 712
  AND person_id = 57
  AND filer_entity_number = '828652361'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2779,
    total_contest_votes = 11762,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 102
  AND person_id = 507
  AND filer_entity_number = '242117'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2799,
    total_contest_votes = 11762,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 344
  AND person_id = 702
  AND filer_entity_number = '529416115'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3069,
    total_contest_votes = 11762,
    winning_margin_votes = 270,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 713
  AND person_id = 1008
  AND filer_entity_number = '703665792'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3115,
    total_contest_votes = 11762,
    winning_margin_votes = 316,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Belknap-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 71
  AND person_id = 102
  AND filer_entity_number = '244342'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2680,
    total_contest_votes = 12142,
    winning_margin_votes = 948,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 345
  AND person_id = 703
  AND filer_entity_number = '471543712'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2579,
    total_contest_votes = 12142,
    winning_margin_votes = 847,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 347
  AND person_id = 273
  AND filer_entity_number = '946977292'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2339,
    total_contest_votes = 12142,
    winning_margin_votes = 607,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 346
  AND person_id = 704
  AND filer_entity_number = '494551805'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1280,
    total_contest_votes = 12142,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 714
  AND person_id = 1009
  AND filer_entity_number = '919636994'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1732,
    total_contest_votes = 12142,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 715
  AND person_id = 1010
  AND filer_entity_number = '290414861'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1532,
    total_contest_votes = 12142,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 173
  AND person_id = 557
  AND filer_entity_number = '244374'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2604,
    total_contest_votes = 8034,
    winning_margin_votes = 1215,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 95
  AND person_id = 501
  AND filer_entity_number = '244345'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2744,
    total_contest_votes = 8034,
    winning_margin_votes = 1355,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 348
  AND person_id = 130
  AND filer_entity_number = '537585889'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1297,
    total_contest_votes = 8034,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1487
  AND person_id = 1721
  AND filer_entity_number = 'sos-2026-house-carroll-2-erlon-jones'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1389,
    total_contest_votes = 8034,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 128
  AND person_id = 523
  AND filer_entity_number = '244315'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2343,
    total_contest_votes = 7727,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 350
  AND person_id = 708
  AND filer_entity_number = '726272382'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2681,
    total_contest_votes = 7727,
    winning_margin_votes = 338,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 10
  AND person_id = 58
  AND filer_entity_number = '243643'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2703,
    total_contest_votes = 7727,
    winning_margin_votes = 360,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 718
  AND person_id = 226
  AND filer_entity_number = '684912775'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 787,
    total_contest_votes = 1620,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1459
  AND person_id = 1693
  AND filer_entity_number = 'sos-2026-house-carroll-5-morgan-bultman'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 833,
    total_contest_votes = 1620,
    winning_margin_votes = 46,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 719
  AND person_id = 1014
  AND filer_entity_number = '636263897'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3618,
    total_contest_votes = 7643,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 353
  AND person_id = 711
  AND filer_entity_number = '163435017'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4025,
    total_contest_votes = 7643,
    winning_margin_votes = 407,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Carroll-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 722
  AND person_id = 1017
  AND filer_entity_number = '159970479'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1120,
    total_contest_votes = 1437,
    winning_margin_votes = 803,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 355
  AND person_id = 713
  AND filer_entity_number = '988968719'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 317,
    total_contest_votes = 1437,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 724
  AND person_id = 1019
  AND filer_entity_number = '875131478'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1926,
    total_contest_votes = 7002,
    winning_margin_votes = 243,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 364
  AND person_id = 722
  AND filer_entity_number = '276840361'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1860,
    total_contest_votes = 7002,
    winning_margin_votes = 177,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 365
  AND person_id = 723
  AND filer_entity_number = '193199565'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1533,
    total_contest_votes = 7002,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 731
  AND person_id = 1025
  AND filer_entity_number = '161316602'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1683,
    total_contest_votes = 7002,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 111
  AND person_id = 216
  AND filer_entity_number = '242480'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 778,
    total_contest_votes = 1460,
    winning_margin_votes = 96,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 366
  AND person_id = 724
  AND filer_entity_number = '743179569'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 682,
    total_contest_votes = 1460,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 732
  AND person_id = 410
  AND filer_entity_number = '708461180'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1007,
    total_contest_votes = 1917,
    winning_margin_votes = 97,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 367
  AND person_id = 725
  AND filer_entity_number = '134090062'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 910,
    total_contest_votes = 1917,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 255
  AND person_id = 93
  AND filer_entity_number = '242306'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2001,
    total_contest_votes = 3363,
    winning_margin_votes = 639,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 368
  AND person_id = 726
  AND filer_entity_number = '916858048'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1362,
    total_contest_votes = 3363,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1489
  AND person_id = 1723
  AND filer_entity_number = 'sos-2026-house-cheshire-13-matthew-santonastaso'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1083,
    total_contest_votes = 2727,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 369
  AND person_id = 727
  AND filer_entity_number = '583793564'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1644,
    total_contest_votes = 2727,
    winning_margin_votes = 561,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 104
  AND person_id = 4
  AND filer_entity_number = '242610'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8913,
    total_contest_votes = 26539,
    winning_margin_votes = 4683,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 370
  AND person_id = 275
  AND filer_entity_number = '437051390'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 9361,
    total_contest_votes = 26539,
    winning_margin_votes = 5131,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 107
  AND person_id = 329
  AND filer_entity_number = '242245'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4230,
    total_contest_votes = 26539,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 734
  AND person_id = 1027
  AND filer_entity_number = '457969115'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4035,
    total_contest_votes = 26539,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 733
  AND person_id = 1026
  AND filer_entity_number = '157014061'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4436,
    total_contest_votes = 6684,
    winning_margin_votes = 2188,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 371
  AND person_id = 178
  AND filer_entity_number = '528951837'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2248,
    total_contest_votes = 6684,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 736
  AND person_id = 1029
  AND filer_entity_number = '993041662'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3731,
    total_contest_votes = 7168,
    winning_margin_votes = 294,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 372
  AND person_id = 729
  AND filer_entity_number = '819015556'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3437,
    total_contest_votes = 7168,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 737
  AND person_id = 180
  AND filer_entity_number = '611286037'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 356
  AND person_id = 177
  AND filer_entity_number = '219832432'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1657,
    total_contest_votes = 2165,
    winning_margin_votes = 1149,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 357
  AND person_id = 276
  AND filer_entity_number = '491290892'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 508,
    total_contest_votes = 2165,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1488
  AND person_id = 1722
  AND filer_entity_number = 'sos-2026-house-cheshire-3-marissa-w-salisbury'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1413,
    total_contest_votes = 1944,
    winning_margin_votes = 882,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 359
  AND person_id = 277
  AND filer_entity_number = '894757106'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 531,
    total_contest_votes = 1944,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 725
  AND person_id = 1020
  AND filer_entity_number = '612044953'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1529,
    total_contest_votes = 2336,
    winning_margin_votes = 722,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 360
  AND person_id = 21
  AND filer_entity_number = '169322953'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 807,
    total_contest_votes = 2336,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 726
  AND person_id = 1021
  AND filer_entity_number = '481547162'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2477,
    total_contest_votes = 8052,
    winning_margin_votes = 771,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 93
  AND person_id = 114
  AND filer_entity_number = '242589'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2378,
    total_contest_votes = 8052,
    winning_margin_votes = 672,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 18
  AND person_id = 35
  AND filer_entity_number = '242318'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1706,
    total_contest_votes = 8052,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2731
  AND person_id = 2650
  AND filer_entity_number = 'sos-2026-house-cheshire-6-sean-graves'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1491,
    total_contest_votes = 8052,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 727
  AND person_id = 1022
  AND filer_entity_number = '928563530'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1536,
    total_contest_votes = 1995,
    winning_margin_votes = 1077,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 361
  AND person_id = 328
  AND filer_entity_number = '300879184'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 459,
    total_contest_votes = 1995,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 728
  AND person_id = 1023
  AND filer_entity_number = '368764955'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 362
  AND person_id = 720
  AND filer_entity_number = '340331796'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1359,
    total_contest_votes = 2395,
    winning_margin_votes = 323,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 363
  AND person_id = 721
  AND filer_entity_number = '206354309'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1036,
    total_contest_votes = 2395,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Cheshire-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 729
  AND person_id = 214
  AND filer_entity_number = '406799981'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1155,
    total_contest_votes = 4932,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2732
  AND person_id = 2651
  AND filer_entity_number = 'sos-2026-house-coos-1-jay-ennis'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1157,
    total_contest_votes = 4932,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 374
  AND person_id = 731
  AND filer_entity_number = '902305014'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1400,
    total_contest_votes = 4932,
    winning_margin_votes = 243,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 742
  AND person_id = 1033
  AND filer_entity_number = '998856747'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1220,
    total_contest_votes = 4932,
    winning_margin_votes = 63,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 741
  AND person_id = 1032
  AND filer_entity_number = '750987727'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 591,
    total_contest_votes = 1839,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 375
  AND person_id = 732
  AND filer_entity_number = '569380796'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1248,
    total_contest_votes = 1839,
    winning_margin_votes = 657,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 743
  AND person_id = 181
  AND filer_entity_number = '898488992'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 744
  AND person_id = 233
  AND filer_entity_number = '908077156'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 813,
    total_contest_votes = 2060,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2733
  AND person_id = 2652
  AND filer_entity_number = 'sos-2026-house-coos-4-dave-holmander'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 317,
    total_contest_votes = 2060,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2607
  AND person_id = 2518
  AND filer_entity_number = 'sos-2026-house-coos-4-scott-mckinnon-black'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 930,
    total_contest_votes = 2060,
    winning_margin_votes = 117,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 116
  AND person_id = 234
  AND filer_entity_number = '242159'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 987,
    total_contest_votes = 4098,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2061
  AND person_id = 2366
  AND filer_entity_number = 'sos-2026-house-coos-5-cassie-mason'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1534,
    total_contest_votes = 4098,
    winning_margin_votes = 547,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 745
  AND person_id = 1036
  AND filer_entity_number = '913919488'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1577,
    total_contest_votes = 4098,
    winning_margin_votes = 590,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 746
  AND person_id = 109
  AND filer_entity_number = '926971653'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1051,
    total_contest_votes = 1731,
    winning_margin_votes = 371,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 376
  AND person_id = 733
  AND filer_entity_number = '941520188'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 680,
    total_contest_votes = 1731,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 747
  AND person_id = 1038
  AND filer_entity_number = '511297023'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2698,
    total_contest_votes = 5045,
    winning_margin_votes = 351,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2734
  AND person_id = 447
  AND filer_entity_number = '242608'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2347,
    total_contest_votes = 5045,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Coos-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 119
  AND person_id = 235
  AND filer_entity_number = '242354'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1137,
    total_contest_votes = 2201,
    winning_margin_votes = 73,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 388
  AND person_id = 745
  AND filer_entity_number = '711681955'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1064,
    total_contest_votes = 2201,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 755
  AND person_id = 1046
  AND filer_entity_number = '529853762'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 392
  AND person_id = 334
  AND filer_entity_number = '582279421'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 390
  AND person_id = 183
  AND filer_entity_number = '831174171'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 391
  AND person_id = 184
  AND filer_entity_number = '113789964'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 393
  AND person_id = 335
  AND filer_entity_number = '286389337'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 394
  AND person_id = 134
  AND filer_entity_number = '410160896'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 395
  AND person_id = 747
  AND filer_entity_number = '321473811'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 396
  AND person_id = 748
  AND filer_entity_number = '584745313'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 397
  AND person_id = 322
  AND filer_entity_number = '154332339'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 398
  AND person_id = 282
  AND filer_entity_number = '364167303'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4702,
    total_contest_votes = 8723,
    winning_margin_votes = 681,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 399
  AND person_id = 749
  AND filer_entity_number = '731942836'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4021,
    total_contest_votes = 8723,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 757
  AND person_id = 319
  AND filer_entity_number = '965968223'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 380
  AND person_id = 278
  AND filer_entity_number = '975930085'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1047,
    total_contest_votes = 1645,
    winning_margin_votes = 449,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 381
  AND person_id = 132
  AND filer_entity_number = '994436062'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 598,
    total_contest_votes = 1645,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 749
  AND person_id = 1040
  AND filer_entity_number = '111132982'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1127,
    total_contest_votes = 1839,
    winning_margin_votes = 415,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 382
  AND person_id = 279
  AND filer_entity_number = '944831423'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 712,
    total_contest_votes = 1839,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 209
  AND person_id = 583
  AND filer_entity_number = '244335'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1391,
    total_contest_votes = 4382,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 383
  AND person_id = 740
  AND filer_entity_number = '912379930'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1472,
    total_contest_votes = 4382,
    winning_margin_votes = 81,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 751
  AND person_id = 1042
  AND filer_entity_number = '837591236'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1519,
    total_contest_votes = 4382,
    winning_margin_votes = 128,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 750
  AND person_id = 371
  AND filer_entity_number = '674580059'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1027,
    total_contest_votes = 1923,
    winning_margin_votes = 131,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 384
  AND person_id = 741
  AND filer_entity_number = '678620606'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 896,
    total_contest_votes = 1923,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 752
  AND person_id = 372
  AND filer_entity_number = '770494838'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 990,
    total_contest_votes = 1728,
    winning_margin_votes = 252,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 385
  AND person_id = 332
  AND filer_entity_number = '756434822'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 738,
    total_contest_votes = 1728,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 753
  AND person_id = 1044
  AND filer_entity_number = '776300933'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2720,
    total_contest_votes = 9914,
    winning_margin_votes = 1270,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 386
  AND person_id = 280
  AND filer_entity_number = '288200830'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2905,
    total_contest_votes = 9914,
    winning_margin_votes = 1455,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 387
  AND person_id = 281
  AND filer_entity_number = '823331609'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2839,
    total_contest_votes = 9914,
    winning_margin_votes = 1389,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 68
  AND person_id = 133
  AND filer_entity_number = '242446'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1450,
    total_contest_votes = 9914,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 754
  AND person_id = 1045
  AND filer_entity_number = '867896125'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1152,
    total_contest_votes = 1973,
    winning_margin_votes = 331,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 13
  AND person_id = 428
  AND filer_entity_number = '244319'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 821,
    total_contest_votes = 1973,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Grafton-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 143
  AND person_id = 536
  AND filer_entity_number = '243740'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2798,
    total_contest_votes = 21691,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 401
  AND person_id = 751
  AND filer_entity_number = '567978384'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2665,
    total_contest_votes = 21691,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 400
  AND person_id = 750
  AND filer_entity_number = '958381778'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2482,
    total_contest_votes = 21691,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2735
  AND person_id = 2653
  AND filer_entity_number = 'sos-2026-house-hillsborough-1-noah-lamoureaux'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3443,
    total_contest_votes = 21691,
    winning_margin_votes = 645,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 760
  AND person_id = 1050
  AND filer_entity_number = '291261766'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3475,
    total_contest_votes = 21691,
    winning_margin_votes = 677,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 762
  AND person_id = 1052
  AND filer_entity_number = '540281415'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3446,
    total_contest_votes = 21691,
    winning_margin_votes = 648,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 763
  AND person_id = 238
  AND filer_entity_number = '885571542'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3382,
    total_contest_votes = 21691,
    winning_margin_votes = 584,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 761
  AND person_id = 237
  AND filer_entity_number = '590947146'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2204,
    total_contest_votes = 8690,
    winning_margin_votes = 299,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 423
  AND person_id = 42
  AND filer_entity_number = '648766650'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2245,
    total_contest_votes = 8690,
    winning_margin_votes = 340,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 424
  AND person_id = 43
  AND filer_entity_number = '645031335'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2336,
    total_contest_votes = 8690,
    winning_margin_votes = 431,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 425
  AND person_id = 774
  AND filer_entity_number = '659265962'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1905,
    total_contest_votes = 8690,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 775
  AND person_id = 84
  AND filer_entity_number = '863658689'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1985,
    total_contest_votes = 7353,
    winning_margin_votes = 703,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 73
  AND person_id = 484
  AND filer_entity_number = '244267'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2026,
    total_contest_votes = 7353,
    winning_margin_votes = 744,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 426
  AND person_id = 340
  AND filer_entity_number = '261335372'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2060,
    total_contest_votes = 7353,
    winning_margin_votes = 778,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 427
  AND person_id = 292
  AND filer_entity_number = '291047697'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1282,
    total_contest_votes = 7353,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 776
  AND person_id = 1065
  AND filer_entity_number = '491030828'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6800,
    total_contest_votes = 97812,
    winning_margin_votes = 941,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 431
  AND person_id = 777
  AND filer_entity_number = '378282685'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6351,
    total_contest_votes = 97812,
    winning_margin_votes = 492,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 88
  AND person_id = 496
  AND filer_entity_number = '242141'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6506,
    total_contest_votes = 97812,
    winning_margin_votes = 647,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 430
  AND person_id = 776
  AND filer_entity_number = '214237706'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6543,
    total_contest_votes = 97812,
    winning_margin_votes = 684,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 78
  AND person_id = 489
  AND filer_entity_number = '243697'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 7144,
    total_contest_votes = 97812,
    winning_margin_votes = 1285,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 429
  AND person_id = 136
  AND filer_entity_number = '209815421'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6318,
    total_contest_votes = 97812,
    winning_margin_votes = 459,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 428
  AND person_id = 775
  AND filer_entity_number = '795968323'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 7275,
    total_contest_votes = 97812,
    winning_margin_votes = 1416,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 432
  AND person_id = 137
  AND filer_entity_number = '982982608'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6846,
    total_contest_votes = 97812,
    winning_margin_votes = 987,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 101
  AND person_id = 138
  AND filer_entity_number = '242147'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 766,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2062
  AND person_id = 491
  AND filer_entity_number = '244275'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5498,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 94
  AND person_id = 376
  AND filer_entity_number = '243585'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5536,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 778
  AND person_id = 219
  AND filer_entity_number = '148644181'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5842,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 84
  AND person_id = 31
  AND filer_entity_number = '208225'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5286,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 779
  AND person_id = 375
  AND filer_entity_number = '173929071'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4809,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 777
  AND person_id = 1066
  AND filer_entity_number = '931553050'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5155,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 780
  AND person_id = 1067
  AND filer_entity_number = '657605813'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5859,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 82
  AND person_id = 91
  AND filer_entity_number = '242295'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5278,
    total_contest_votes = 97812,
    winning_margin_votes = NULL,
    seats_available = 8,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 781
  AND person_id = 1068
  AND filer_entity_number = '589157488'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1838,
    total_contest_votes = 6631,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 438
  AND person_id = 783
  AND filer_entity_number = '498939256'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 751,
    total_contest_votes = 6631,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 437
  AND person_id = 782
  AND filer_entity_number = '661452161'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2062,
    total_contest_votes = 6631,
    winning_margin_votes = 224,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 788
  AND person_id = 379
  AND filer_entity_number = '922305103'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1980,
    total_contest_votes = 6631,
    winning_margin_votes = 142,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 787
  AND person_id = 103
  AND filer_entity_number = '867997216'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2000,
    total_contest_votes = 7294,
    winning_margin_votes = 266,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 439
  AND person_id = 784
  AND filer_entity_number = '803824405'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1907,
    total_contest_votes = 7294,
    winning_margin_votes = 173,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 440
  AND person_id = 785
  AND filer_entity_number = '871274556'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1653,
    total_contest_votes = 7294,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 789
  AND person_id = 63
  AND filer_entity_number = '704349705'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1734,
    total_contest_votes = 7294,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 790
  AND person_id = 78
  AND filer_entity_number = '327856091'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2000,
    total_contest_votes = 7238,
    winning_margin_votes = 440,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1463
  AND person_id = 1697
  AND filer_entity_number = 'sos-2026-house-hillsborough-16-ben-baroody'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2146,
    total_contest_votes = 7238,
    winning_margin_votes = 586,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2738
  AND person_id = 2656
  AND filer_entity_number = 'sos-2026-house-hillsborough-16-maxine-mosley'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1560,
    total_contest_votes = 7238,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 791
  AND person_id = 1074
  AND filer_entity_number = '985589882'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1532,
    total_contest_votes = 7238,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 792
  AND person_id = 1075
  AND filer_entity_number = '541731699'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2255,
    total_contest_votes = 6017,
    winning_margin_votes = 864,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 441
  AND person_id = 786
  AND filer_entity_number = '564884541'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2371,
    total_contest_votes = 6017,
    winning_margin_votes = 980,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 442
  AND person_id = 787
  AND filer_entity_number = '307323624'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1391,
    total_contest_votes = 6017,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 793
  AND person_id = 1076
  AND filer_entity_number = '344622992'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1823,
    total_contest_votes = 5022,
    winning_margin_votes = 532,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1464
  AND person_id = 1698
  AND filer_entity_number = 'sos-2026-house-hillsborough-18-james-normand'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1908,
    total_contest_votes = 5022,
    winning_margin_votes = 617,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 113
  AND person_id = 293
  AND filer_entity_number = '147366'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1291,
    total_contest_votes = 5022,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 794
  AND person_id = 380
  AND filer_entity_number = '123886721'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1694,
    total_contest_votes = 5505,
    winning_margin_votes = 633,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 444
  AND person_id = 789
  AND filer_entity_number = '594860712'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1692,
    total_contest_votes = 5505,
    winning_margin_votes = 631,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 443
  AND person_id = 788
  AND filer_entity_number = '716871733'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1058,
    total_contest_votes = 5505,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 115
  AND person_id = 381
  AND filer_entity_number = '242247'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1061,
    total_contest_votes = 5505,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 797
  AND person_id = 1078
  AND filer_entity_number = '845422154'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6037,
    total_contest_votes = 73824,
    winning_margin_votes = 911,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 38
  AND person_id = 221
  AND filer_entity_number = '242582'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5631,
    total_contest_votes = 73824,
    winning_margin_votes = 505,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 406
  AND person_id = 756
  AND filer_entity_number = '979003293'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5751,
    total_contest_votes = 73824,
    winning_margin_votes = 625,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 24
  AND person_id = 437
  AND filer_entity_number = '242632'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5724,
    total_contest_votes = 73824,
    winning_margin_votes = 598,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 403
  AND person_id = 753
  AND filer_entity_number = '948356267'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5612,
    total_contest_votes = 73824,
    winning_margin_votes = 486,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 405
  AND person_id = 755
  AND filer_entity_number = '168836849'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5434,
    total_contest_votes = 73824,
    winning_margin_votes = 308,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1461
  AND person_id = 1695
  AND filer_entity_number = 'sos-2026-house-hillsborough-2-sheila-quick'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5649,
    total_contest_votes = 73824,
    winning_margin_votes = 523,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 402
  AND person_id = 752
  AND filer_entity_number = '260232649'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5126,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 765
  AND person_id = 374
  AND filer_entity_number = '310652107'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4803,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 766
  AND person_id = 88
  AND filer_entity_number = '707888550'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5056,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 29
  AND person_id = 239
  AND filer_entity_number = '242625'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4679,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 764
  AND person_id = 1054
  AND filer_entity_number = '611371733'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4744,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1492
  AND person_id = 1726
  AND filer_entity_number = 'sos-2026-house-hillsborough-2-pat-macmonagle'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4908,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 27
  AND person_id = 440
  AND filer_entity_number = '242221'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4670,
    total_contest_votes = 73824,
    winning_margin_votes = NULL,
    seats_available = 7,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1491
  AND person_id = 1725
  AND filer_entity_number = 'sos-2026-house-hillsborough-2-phil-greazzo'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1711,
    total_contest_votes = 5479,
    winning_margin_votes = 604,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 445
  AND person_id = 294
  AND filer_entity_number = '440685125'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1694,
    total_contest_votes = 5479,
    winning_margin_votes = 587,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1465
  AND person_id = 1699
  AND filer_entity_number = 'sos-2026-house-hillsborough-20-pauline-martineau'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 967,
    total_contest_votes = 5479,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 799
  AND person_id = 1079
  AND filer_entity_number = '459546569'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1107,
    total_contest_votes = 5479,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 798
  AND person_id = 242
  AND filer_entity_number = '583915642'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2556,
    total_contest_votes = 6869,
    winning_margin_votes = 710,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 447
  AND person_id = 135
  AND filer_entity_number = '159570504'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2467,
    total_contest_votes = 6869,
    winning_margin_votes = 621,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 446
  AND person_id = 790
  AND filer_entity_number = '211233038'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1846,
    total_contest_votes = 6869,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 800
  AND person_id = 1080
  AND filer_entity_number = '302232465'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1345,
    total_contest_votes = 4307,
    winning_margin_votes = 547,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 117
  AND person_id = 517
  AND filer_entity_number = '244334'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1433,
    total_contest_votes = 4307,
    winning_margin_votes = 635,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 449
  AND person_id = 295
  AND filer_entity_number = '294262828'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 798,
    total_contest_votes = 4307,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 802
  AND person_id = 592
  AND filer_entity_number = '861767392'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 731,
    total_contest_votes = 4307,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 801
  AND person_id = 1081
  AND filer_entity_number = '824619412'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 451
  AND person_id = 20
  AND filer_entity_number = '619735115'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 450
  AND person_id = 343
  AND filer_entity_number = '795943700'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1385,
    total_contest_votes = 4439,
    winning_margin_votes = 518,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 452
  AND person_id = 792
  AND filer_entity_number = '131071527'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1518,
    total_contest_votes = 4439,
    winning_margin_votes = 651,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2739
  AND person_id = 2657
  AND filer_entity_number = 'sos-2026-house-hillsborough-24-jessica-margeson'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 867,
    total_contest_votes = 4439,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 804
  AND person_id = 1084
  AND filer_entity_number = '589803140'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 669,
    total_contest_votes = 4439,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 803
  AND person_id = 1083
  AND filer_entity_number = '552481531'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1077,
    total_contest_votes = 2954,
    winning_margin_votes = 387,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-25',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 455
  AND person_id = 795
  AND filer_entity_number = '400763740'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1187,
    total_contest_votes = 2954,
    winning_margin_votes = 497,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-25',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 118
  AND person_id = 296
  AND filer_entity_number = '242790'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 690,
    total_contest_votes = 2954,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-25',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 805
  AND person_id = 243
  AND filer_entity_number = '382626619'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1515,
    total_contest_votes = 4854,
    winning_margin_votes = 555,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-26',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 457
  AND person_id = 797
  AND filer_entity_number = '764629839'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1545,
    total_contest_votes = 4854,
    winning_margin_votes = 585,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-26',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 459
  AND person_id = 331
  AND filer_entity_number = '311799006'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 960,
    total_contest_votes = 4854,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-26',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2740
  AND person_id = 96
  AND filer_entity_number = '242617'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 834,
    total_contest_votes = 4854,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-26',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 806
  AND person_id = 1085
  AND filer_entity_number = '778544636'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 783,
    total_contest_votes = 1744,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-27',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2063
  AND person_id = 519
  AND filer_entity_number = '244341'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 961,
    total_contest_votes = 1744,
    winning_margin_votes = 178,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-27',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 126
  AND person_id = 382
  AND filer_entity_number = '242586'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1804,
    total_contest_votes = 7832,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 462
  AND person_id = 801
  AND filer_entity_number = '679250789'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1813,
    total_contest_votes = 7832,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 461
  AND person_id = 800
  AND filer_entity_number = '418973305'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2249,
    total_contest_votes = 7832,
    winning_margin_votes = 436,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 145
  AND person_id = 163
  AND filer_entity_number = '243119'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1966,
    total_contest_votes = 7832,
    winning_margin_votes = 153,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 807
  AND person_id = 246
  AND filer_entity_number = '623126011'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4169,
    total_contest_votes = 29545,
    winning_margin_votes = 686,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 464
  AND person_id = 803
  AND filer_entity_number = '644513881'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4144,
    total_contest_votes = 29545,
    winning_margin_votes = 661,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 465
  AND person_id = 804
  AND filer_entity_number = '410950184'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3920,
    total_contest_votes = 29545,
    winning_margin_votes = 437,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 463
  AND person_id = 802
  AND filer_entity_number = '927926121'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3968,
    total_contest_votes = 29545,
    winning_margin_votes = 485,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 466
  AND person_id = 805
  AND filer_entity_number = '237176248'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3322,
    total_contest_votes = 29545,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 809
  AND person_id = 383
  AND filer_entity_number = '430536848'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3483,
    total_contest_votes = 29545,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 808
  AND person_id = 148
  AND filer_entity_number = '616144714'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3208,
    total_contest_votes = 29545,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 153
  AND person_id = 542
  AND filer_entity_number = '244352'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3331,
    total_contest_votes = 29545,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 162
  AND person_id = 384
  AND filer_entity_number = '242121'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1137,
    total_contest_votes = 4846,
    winning_margin_votes = 529,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 408
  AND person_id = 143
  AND filer_entity_number = '743086199'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1788,
    total_contest_votes = 4846,
    winning_margin_votes = 1180,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2736
  AND person_id = 2654
  AND filer_entity_number = 'sos-2026-house-hillsborough-3-michael-joseph'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1313,
    total_contest_votes = 4846,
    winning_margin_votes = 705,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 407
  AND person_id = 757
  AND filer_entity_number = '920423549'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 608,
    total_contest_votes = 4846,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 767
  AND person_id = 1057
  AND filer_entity_number = '915760779'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1227,
    total_contest_votes = 2087,
    winning_margin_votes = 367,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-31',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 169
  AND person_id = 297
  AND filer_entity_number = '242695'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 860,
    total_contest_votes = 2087,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-31',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 813
  AND person_id = 1089
  AND filer_entity_number = '287845170'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2275,
    total_contest_votes = 12495,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1467
  AND person_id = 1701
  AND filer_entity_number = 'sos-2026-house-hillsborough-32-kermit-williams'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2205,
    total_contest_votes = 12495,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 468
  AND person_id = 807
  AND filer_entity_number = '565087954'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2778,
    total_contest_votes = 12495,
    winning_margin_votes = 503,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 814
  AND person_id = 190
  AND filer_entity_number = '633264564'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2599,
    total_contest_votes = 12495,
    winning_margin_votes = 324,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 174
  AND person_id = 185
  AND filer_entity_number = '242202'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2638,
    total_contest_votes = 12495,
    winning_margin_votes = 363,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 815
  AND person_id = 244
  AND filer_entity_number = '272719754'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1930,
    total_contest_votes = 5415,
    winning_margin_votes = 869,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-33',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 175
  AND person_id = 298
  AND filer_entity_number = '243578'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2424,
    total_contest_votes = 5415,
    winning_margin_votes = 1363,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-33',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 469
  AND person_id = 13
  AND filer_entity_number = '936668791'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1061,
    total_contest_votes = 5415,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-33',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 816
  AND person_id = 1090
  AND filer_entity_number = '981044587'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3678,
    total_contest_votes = 18968,
    winning_margin_votes = 1068,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 181
  AND person_id = 299
  AND filer_entity_number = '242602'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3738,
    total_contest_votes = 18968,
    winning_margin_votes = 1128,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 271
  AND person_id = 188
  AND filer_entity_number = '242053'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3820,
    total_contest_votes = 18968,
    winning_margin_votes = 1210,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 176
  AND person_id = 344
  AND filer_entity_number = '242357'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2587,
    total_contest_votes = 18968,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 179
  AND person_id = 560
  AND filer_entity_number = '242365'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2610,
    total_contest_votes = 18968,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 817
  AND person_id = 1091
  AND filer_entity_number = '334652023'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2535,
    total_contest_votes = 18968,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 818
  AND person_id = 1092
  AND filer_entity_number = '592478964'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2642,
    total_contest_votes = 9633,
    winning_margin_votes = 398,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 471
  AND person_id = 808
  AND filer_entity_number = '384689454'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2606,
    total_contest_votes = 9633,
    winning_margin_votes = 362,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 470
  AND person_id = 94
  AND filer_entity_number = '315448722'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2141,
    total_contest_votes = 9633,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 820
  AND person_id = 1093
  AND filer_entity_number = '862996365'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2244,
    total_contest_votes = 9633,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 819
  AND person_id = 245
  AND filer_entity_number = '456408162'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 7636,
    total_contest_votes = 13579,
    winning_margin_votes = 2145,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-37',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 193
  AND person_id = 139
  AND filer_entity_number = '242705'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 452,
    total_contest_votes = 13579,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-37',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2613
  AND person_id = 568
  AND filer_entity_number = 'sos-2026-house-hillsborough-37-daryl-dangelo'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5491,
    total_contest_votes = 13579,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-37',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 822
  AND person_id = 1094
  AND filer_entity_number = '894183672'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5580,
    total_contest_votes = 19521,
    winning_margin_votes = 1194,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 475
  AND person_id = 812
  AND filer_entity_number = '834460369'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5390,
    total_contest_votes = 19521,
    winning_margin_votes = 1004,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 476
  AND person_id = 813
  AND filer_entity_number = '699833133'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4165,
    total_contest_votes = 19521,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2742
  AND person_id = 2659
  AND filer_entity_number = 'sos-2026-house-hillsborough-39-jon-dipietro'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4386,
    total_contest_votes = 19521,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 825
  AND person_id = 1096
  AND filer_entity_number = '213598008'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2435,
    total_contest_votes = 8833,
    winning_margin_votes = 804,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 410
  AND person_id = 760
  AND filer_entity_number = '374549681'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2440,
    total_contest_votes = 8833,
    winning_margin_votes = 809,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 411
  AND person_id = 284
  AND filer_entity_number = '831946027'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2327,
    total_contest_votes = 8833,
    winning_margin_votes = 696,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 409
  AND person_id = 759
  AND filer_entity_number = '336527715'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1631,
    total_contest_votes = 8833,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 768
  AND person_id = 1058
  AND filer_entity_number = '627699779'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8868,
    total_contest_votes = 54220,
    winning_margin_votes = 3633,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 218
  AND person_id = 346
  AND filer_entity_number = '242151'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8702,
    total_contest_votes = 54220,
    winning_margin_votes = 3467,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 479
  AND person_id = 115
  AND filer_entity_number = '894741907'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8321,
    total_contest_votes = 54220,
    winning_margin_votes = 3086,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 480
  AND person_id = 816
  AND filer_entity_number = '551018442'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8490,
    total_contest_votes = 54220,
    winning_margin_votes = 3255,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 481
  AND person_id = 300
  AND filer_entity_number = '730284974'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5235,
    total_contest_votes = 54220,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1494
  AND person_id = 1728
  AND filer_entity_number = 'sos-2026-house-hillsborough-40-bill-o-brien'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5029,
    total_contest_votes = 54220,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 828
  AND person_id = 1098
  AND filer_entity_number = '465667939'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4836,
    total_contest_votes = 54220,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 827
  AND person_id = 1097
  AND filer_entity_number = '783849773'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4739,
    total_contest_votes = 54220,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-40',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1495
  AND person_id = 1729
  AND filer_entity_number = 'sos-2026-house-hillsborough-40-robert-rivera'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5726,
    total_contest_votes = 28122,
    winning_margin_votes = 2331,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 483
  AND person_id = 817
  AND filer_entity_number = '975612894'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6316,
    total_contest_votes = 28122,
    winning_margin_votes = 2921,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 482
  AND person_id = 347
  AND filer_entity_number = '180968704'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 6241,
    total_contest_votes = 28122,
    winning_margin_votes = 2846,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 485
  AND person_id = 819
  AND filer_entity_number = '626409655'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3181,
    total_contest_votes = 28122,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1496
  AND person_id = 1730
  AND filer_entity_number = 'sos-2026-house-hillsborough-41-jason-hodgdon'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3263,
    total_contest_votes = 28122,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 830
  AND person_id = 1100
  AND filer_entity_number = '199249323'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3395,
    total_contest_votes = 28122,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-41',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 829
  AND person_id = 1099
  AND filer_entity_number = '508472354'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2985,
    total_contest_votes = 16052,
    winning_margin_votes = 534,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 235
  AND person_id = 607
  AND filer_entity_number = '244268'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2927,
    total_contest_votes = 16052,
    winning_margin_votes = 476,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 487
  AND person_id = 821
  AND filer_entity_number = '123827737'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2928,
    total_contest_votes = 16052,
    winning_margin_votes = 477,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 486
  AND person_id = 820
  AND filer_entity_number = '201892408'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2402,
    total_contest_votes = 16052,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 831
  AND person_id = 101
  AND filer_entity_number = '931698656'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2451,
    total_contest_votes = 16052,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 239
  AND person_id = 186
  AND filer_entity_number = '242243'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2359,
    total_contest_votes = 16052,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-42',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 832
  AND person_id = 1101
  AND filer_entity_number = '288604662'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3726,
    total_contest_votes = 25829,
    winning_margin_votes = 732,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 490
  AND person_id = 823
  AND filer_entity_number = '435166166'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3409,
    total_contest_votes = 25829,
    winning_margin_votes = 415,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 488
  AND person_id = 822
  AND filer_entity_number = '524072843'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3584,
    total_contest_votes = 25829,
    winning_margin_votes = 590,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 491
  AND person_id = 824
  AND filer_entity_number = '872827766'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3753,
    total_contest_votes = 25829,
    winning_margin_votes = 759,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 489
  AND person_id = 140
  AND filer_entity_number = '309451407'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2849,
    total_contest_votes = 25829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 247
  AND person_id = 616
  AND filer_entity_number = '242092'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2994,
    total_contest_votes = 25829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 834
  AND person_id = 7
  AND filer_entity_number = '363902467'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2973,
    total_contest_votes = 25829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 258
  AND person_id = 189
  AND filer_entity_number = '242669'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2541,
    total_contest_votes = 25829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-43',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 833
  AND person_id = 1102
  AND filer_entity_number = '313070323'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4741,
    total_contest_votes = 9247,
    winning_margin_votes = 235,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-45',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 494
  AND person_id = 827
  AND filer_entity_number = '806893258'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4506,
    total_contest_votes = 9247,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-45',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 836
  AND person_id = 28
  AND filer_entity_number = '659846420'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2629,
    total_contest_votes = 9949,
    winning_margin_votes = 656,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 44
  AND person_id = 336
  AND filer_entity_number = '242319'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2679,
    total_contest_votes = 9949,
    winning_margin_votes = 706,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 413
  AND person_id = 286
  AND filer_entity_number = '149291610'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2668,
    total_contest_votes = 9949,
    winning_margin_votes = 695,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 412
  AND person_id = 285
  AND filer_entity_number = '544720638'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1973,
    total_contest_votes = 9949,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1493
  AND person_id = 1727
  AND filer_entity_number = 'sos-2026-house-hillsborough-5-paul-schibbelhute'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2140,
    total_contest_votes = 9542,
    winning_margin_votes = 977,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 56
  AND person_id = 468
  AND filer_entity_number = '243632'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2112,
    total_contest_votes = 9542,
    winning_margin_votes = 949,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 47
  AND person_id = 337
  AND filer_entity_number = '242188'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2106,
    total_contest_votes = 9542,
    winning_margin_votes = 943,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 414
  AND person_id = 764
  AND filer_entity_number = '503233374'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1163,
    total_contest_votes = 9542,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 771
  AND person_id = 1061
  AND filer_entity_number = '410762563'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1026,
    total_contest_votes = 9542,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 769
  AND person_id = 1059
  AND filer_entity_number = '247853680'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 995,
    total_contest_votes = 9542,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 770
  AND person_id = 1060
  AND filer_entity_number = '654102344'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1556,
    total_contest_votes = 7028,
    winning_margin_votes = 463,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 416
  AND person_id = 766
  AND filer_entity_number = '304095101'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1756,
    total_contest_votes = 7028,
    winning_margin_votes = 663,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 417
  AND person_id = 767
  AND filer_entity_number = '362980684'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1556,
    total_contest_votes = 7028,
    winning_margin_votes = 463,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 66
  AND person_id = 289
  AND filer_entity_number = '242696'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1067,
    total_contest_votes = 7028,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 772
  AND person_id = 1062
  AND filer_entity_number = '834936592'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1093,
    total_contest_votes = 7028,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 773
  AND person_id = 1063
  AND filer_entity_number = '966680700'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1697,
    total_contest_votes = 6179,
    winning_margin_votes = 537,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 418
  AND person_id = 290
  AND filer_entity_number = '939883295'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1660,
    total_contest_votes = 6179,
    winning_margin_votes = 500,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 67
  AND person_id = 37
  AND filer_entity_number = '243570'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1662,
    total_contest_votes = 6179,
    winning_margin_votes = 502,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 419
  AND person_id = 769
  AND filer_entity_number = '678994872'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1160,
    total_contest_votes = 6179,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 70
  AND person_id = 481
  AND filer_entity_number = '244343'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2607,
    total_contest_votes = 9920,
    winning_margin_votes = 628,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 420
  AND person_id = 770
  AND filer_entity_number = '914454393'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2512,
    total_contest_votes = 9920,
    winning_margin_votes = 533,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 421
  AND person_id = 338
  AND filer_entity_number = '826720208'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2822,
    total_contest_votes = 9920,
    winning_margin_votes = 843,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 422
  AND person_id = 339
  AND filer_entity_number = '661646419'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1979,
    total_contest_votes = 9920,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Hillsborough-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 774
  AND person_id = 1064
  AND filer_entity_number = '334716672'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 802,
    total_contest_votes = 1530,
    winning_margin_votes = 74,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 495
  AND person_id = 828
  AND filer_entity_number = '616760148'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 728,
    total_contest_votes = 1530,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 837
  AND person_id = 248
  AND filer_entity_number = '154437534'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1040,
    total_contest_votes = 1870,
    winning_margin_votes = 210,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 508
  AND person_id = 841
  AND filer_entity_number = '692930384'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 830,
    total_contest_votes = 1870,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 851
  AND person_id = 198
  AND filer_entity_number = '132399277'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1777,
    total_contest_votes = 6518,
    winning_margin_votes = 285,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 510
  AND person_id = 843
  AND filer_entity_number = '939295740'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1849,
    total_contest_votes = 6518,
    winning_margin_votes = 357,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 17
  AND person_id = 431
  AND filer_entity_number = '243710'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1492,
    total_contest_votes = 6518,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 852
  AND person_id = 81
  AND filer_entity_number = '710172550'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1400,
    total_contest_votes = 6518,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 157
  AND person_id = 389
  AND filer_entity_number = '243639'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 991,
    total_contest_votes = 2373,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 511
  AND person_id = 844
  AND filer_entity_number = '513805718'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1382,
    total_contest_votes = 2373,
    winning_margin_votes = 391,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 150
  AND person_id = 540
  AND filer_entity_number = '244264'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 512
  AND person_id = 352
  AND filer_entity_number = '624875171'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1185,
    total_contest_votes = 1702,
    winning_margin_votes = 668,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 124
  AND person_id = 147
  AND filer_entity_number = '18267'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 517,
    total_contest_votes = 1702,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 854
  AND person_id = 1116
  AND filer_entity_number = '294442101'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 513
  AND person_id = 118
  AND filer_entity_number = '921882528'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1408,
    total_contest_votes = 1840,
    winning_margin_votes = 976,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 514
  AND person_id = 845
  AND filer_entity_number = '170062891'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 432,
    total_contest_votes = 1840,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 856
  AND person_id = 1118
  AND filer_entity_number = '551023145'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 278
  AND person_id = 3
  AND filer_entity_number = '242732'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 910,
    total_contest_votes = 1939,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 496
  AND person_id = 829
  AND filer_entity_number = '206378181'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1029,
    total_contest_votes = 1939,
    winning_margin_votes = 119,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 838
  AND person_id = 80
  AND filer_entity_number = '772982031'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1110,
    total_contest_votes = 1556,
    winning_margin_votes = 664,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 74
  AND person_id = 485
  AND filer_entity_number = '244280'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 446,
    total_contest_votes = 1556,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 857
  AND person_id = 1119
  AND filer_entity_number = '851760537'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1728,
    total_contest_votes = 2286,
    winning_margin_votes = 1170,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 243
  AND person_id = 27
  AND filer_entity_number = '243450'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 558,
    total_contest_votes = 2286,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 858
  AND person_id = 1120
  AND filer_entity_number = '720747127'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1135,
    total_contest_votes = 1800,
    winning_margin_votes = 470,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 515
  AND person_id = 846
  AND filer_entity_number = '785911796'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 665,
    total_contest_votes = 1800,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1501
  AND person_id = 1735
  AND filer_entity_number = 'sos-2026-house-merrimack-22-jonathan-r-cate'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1014,
    total_contest_votes = 1569,
    winning_margin_votes = 459,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 131
  AND person_id = 526
  AND filer_entity_number = '243633'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 555,
    total_contest_votes = 1569,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 859
  AND person_id = 1121
  AND filer_entity_number = '115355510'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 516
  AND person_id = 305
  AND filer_entity_number = '742279668'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 518
  AND person_id = 848
  AND filer_entity_number = '591672954'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 519
  AND person_id = 127
  AND filer_entity_number = '922818768'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5493,
    total_contest_votes = 7931,
    winning_margin_votes = 3055,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-30',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 204
  AND person_id = 578
  AND filer_entity_number = '244333'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2438,
    total_contest_votes = 7931,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-30',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 863
  AND person_id = 1124
  AND filer_entity_number = '498550450'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2430,
    total_contest_votes = 6273,
    winning_margin_votes = 783,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 499
  AND person_id = 832
  AND filer_entity_number = '443885814'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1647,
    total_contest_votes = 6273,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 842
  AND person_id = 196
  AND filer_entity_number = '981182719'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2196,
    total_contest_votes = 6273,
    winning_margin_votes = 549,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 844
  AND person_id = 95
  AND filer_entity_number = '535486646'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1266,
    total_contest_votes = 2035,
    winning_margin_votes = 497,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 229
  AND person_id = 49
  AND filer_entity_number = '208217'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 769,
    total_contest_votes = 2035,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1499
  AND person_id = 1733
  AND filer_entity_number = 'sos-2026-house-merrimack-6-paul-m-little'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2426,
    total_contest_votes = 6548,
    winning_margin_votes = 838,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 225
  AND person_id = 301
  AND filer_entity_number = '147608'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2534,
    total_contest_votes = 6548,
    winning_margin_votes = 946,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 502
  AND person_id = 41
  AND filer_entity_number = '905995752'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1588,
    total_contest_votes = 6548,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 100
  AND person_id = 506
  AND filer_entity_number = '242258'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2580,
    total_contest_votes = 12911,
    winning_margin_votes = 731,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 504
  AND person_id = 166
  AND filer_entity_number = '983158522'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2637,
    total_contest_votes = 12911,
    winning_margin_votes = 788,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 190
  AND person_id = 302
  AND filer_entity_number = '242626'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2542,
    total_contest_votes = 12911,
    winning_margin_votes = 693,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 503
  AND person_id = 195
  AND filer_entity_number = '210172143'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1708,
    total_contest_votes = 12911,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 846
  AND person_id = 1112
  AND filer_entity_number = '270260764'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1849,
    total_contest_votes = 12911,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 281
  AND person_id = 644
  AND filer_entity_number = '242273'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1595,
    total_contest_votes = 12911,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 848
  AND person_id = 1114
  AND filer_entity_number = '677175647'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4844,
    total_contest_votes = 24829,
    winning_margin_votes = 1983,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 137
  AND person_id = 65
  AND filer_entity_number = '242634'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4885,
    total_contest_votes = 24829,
    winning_margin_votes = 2024,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 505
  AND person_id = 350
  AND filer_entity_number = '565337006'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4730,
    total_contest_votes = 24829,
    winning_margin_votes = 1869,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 177
  AND person_id = 351
  AND filer_entity_number = '242676'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4940,
    total_contest_votes = 24829,
    winning_margin_votes = 2079,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 89
  AND person_id = 220
  AND filer_entity_number = '242638'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2569,
    total_contest_votes = 24829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2743
  AND person_id = 2660
  AND filer_entity_number = 'sos-2026-house-merrimack-9-john-f-martin'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2861,
    total_contest_votes = 24829,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Merrimack-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2744
  AND person_id = 2661
  AND filer_entity_number = 'sos-2026-house-merrimack-9-matthew-poulin'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2548,
    total_contest_votes = 14457,
    winning_margin_votes = 234,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 48
  AND person_id = 461
  AND filer_entity_number = '243676'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2638,
    total_contest_votes = 14457,
    winning_margin_votes = 324,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 206
  AND person_id = 580
  AND filer_entity_number = '242358'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2601,
    total_contest_votes = 14457,
    winning_margin_votes = 287,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 522
  AND person_id = 851
  AND filer_entity_number = '803894530'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2182,
    total_contest_votes = 14457,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 85
  AND person_id = 391
  AND filer_entity_number = '243634'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2174,
    total_contest_votes = 14457,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 288
  AND person_id = 200
  AND filer_entity_number = '242254'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2314,
    total_contest_votes = 14457,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 864
  AND person_id = 390
  AND filer_entity_number = '120735307'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 529
  AND person_id = 857
  AND filer_entity_number = '747058718'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 530
  AND person_id = 119
  AND filer_entity_number = '221353026'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 528
  AND person_id = 38
  AND filer_entity_number = '112068647'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5337,
    total_contest_votes = 24355,
    winning_margin_votes = 2678,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1474
  AND person_id = 1708
  AND filer_entity_number = 'sos-2026-house-rockingham-11-enna-grazier'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5656,
    total_contest_votes = 24355,
    winning_margin_votes = 2997,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 531
  AND person_id = 120
  AND filer_entity_number = '559967975'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5409,
    total_contest_votes = 24355,
    winning_margin_votes = 2750,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 533
  AND person_id = 207
  AND filer_entity_number = '400807449'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5294,
    total_contest_votes = 24355,
    winning_margin_votes = 2635,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 532
  AND person_id = 858
  AND filer_entity_number = '145249853'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2659,
    total_contest_votes = 24355,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 876
  AND person_id = 1137
  AND filer_entity_number = '590478143'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2707,
    total_contest_votes = 8843,
    winning_margin_votes = 944,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 534
  AND person_id = 307
  AND filer_entity_number = '672966781'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2687,
    total_contest_votes = 8843,
    winning_margin_votes = 924,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 535
  AND person_id = 308
  AND filer_entity_number = '918346371'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1686,
    total_contest_votes = 8843,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 878
  AND person_id = 1139
  AND filer_entity_number = '672615441'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1763,
    total_contest_votes = 8843,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 877
  AND person_id = 1138
  AND filer_entity_number = '936543658'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2136,
    total_contest_votes = 8433,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 280
  AND person_id = 643
  AND filer_entity_number = '242524'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1759,
    total_contest_votes = 8433,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1476
  AND person_id = 1710
  AND filer_entity_number = 'sos-2026-house-rockingham-15-lisa-demio'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2298,
    total_contest_votes = 8433,
    winning_margin_votes = 162,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 893
  AND person_id = 79
  AND filer_entity_number = '589459260'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2240,
    total_contest_votes = 8433,
    winning_margin_votes = 104,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 895
  AND person_id = 256
  AND filer_entity_number = '611085209'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3276,
    total_contest_votes = 28074,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 552
  AND person_id = 875
  AND filer_entity_number = '125182163'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3226,
    total_contest_votes = 28074,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 149
  AND person_id = 539
  AND filer_entity_number = '242209'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3017,
    total_contest_votes = 28074,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 551
  AND person_id = 874
  AND filer_entity_number = '768431739'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2999,
    total_contest_votes = 28074,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 553
  AND person_id = 876
  AND filer_entity_number = '667263402'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4004,
    total_contest_votes = 28074,
    winning_margin_votes = 728,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 905
  AND person_id = 15
  AND filer_entity_number = '173184312'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3767,
    total_contest_votes = 28074,
    winning_margin_votes = 491,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 198
  AND person_id = 260
  AND filer_entity_number = '242637'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4042,
    total_contest_votes = 28074,
    winning_margin_votes = 766,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 122
  AND person_id = 259
  AND filer_entity_number = '147213'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3743,
    total_contest_votes = 28074,
    winning_margin_votes = 467,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 904
  AND person_id = 203
  AND filer_entity_number = '908187387'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1568,
    total_contest_votes = 7658,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2748
  AND person_id = 2665
  AND filer_entity_number = 'sos-2026-house-rockingham-18-beth-cacciotti'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1713,
    total_contest_votes = 7658,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 554
  AND person_id = 877
  AND filer_entity_number = '142484010'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2236,
    total_contest_votes = 7658,
    winning_margin_votes = 523,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 53
  AND person_id = 22
  AND filer_entity_number = '243640'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2141,
    total_contest_votes = 7658,
    winning_margin_votes = 428,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 147
  AND person_id = 400
  AND filer_entity_number = '243641'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1332,
    total_contest_votes = 2737,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 555
  AND person_id = 878
  AND filer_entity_number = '109045315'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1405,
    total_contest_votes = 2737,
    winning_margin_votes = 73,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 906
  AND person_id = 262
  AND filer_entity_number = '674825679'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3419,
    total_contest_votes = 22285,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 133
  AND person_id = 528
  AND filer_entity_number = '242473'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3398,
    total_contest_votes = 22285,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2745
  AND person_id = 2662
  AND filer_entity_number = 'sos-2026-house-rockingham-2-kendra-cohen'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3218,
    total_contest_votes = 22285,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2746
  AND person_id = 2663
  AND filer_entity_number = 'sos-2026-house-rockingham-2-robert-prieto'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4112,
    total_contest_votes = 22285,
    winning_margin_votes = 693,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 246
  AND person_id = 70
  AND filer_entity_number = '242266'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4112,
    total_contest_votes = 22285,
    winning_margin_votes = 693,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 867
  AND person_id = 66
  AND filer_entity_number = '212885610'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4026,
    total_contest_votes = 22285,
    winning_margin_votes = 607,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 866
  AND person_id = 1127
  AND filer_entity_number = '671462058'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 86
  AND person_id = 494
  AND filer_entity_number = '244375'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 8
  AND person_id = 425
  AND filer_entity_number = '244365'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1689,
    total_contest_votes = 2348,
    winning_margin_votes = 1030,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 144
  AND person_id = 152
  AND filer_entity_number = '242810'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 659,
    total_contest_votes = 2348,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2611
  AND person_id = 2522
  AND filer_entity_number = 'sos-2026-house-rockingham-23-kirsten-larsen-schultz'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3444,
    total_contest_votes = 11610,
    winning_margin_votes = 1021,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 557
  AND person_id = 45
  AND filer_entity_number = '472249699'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3462,
    total_contest_votes = 11610,
    winning_margin_votes = 1039,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 161
  AND person_id = 548
  AND filer_entity_number = '244366'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2281,
    total_contest_votes = 11610,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 910
  AND person_id = 1153
  AND filer_entity_number = '736425953'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2423,
    total_contest_votes = 11610,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 909
  AND person_id = 1152
  AND filer_entity_number = '850154329'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-26',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 559
  AND person_id = 355
  AND filer_entity_number = '736934287'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-27',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 560
  AND person_id = 54
  AND filer_entity_number = '630195317'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-28',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 561
  AND person_id = 356
  AND filer_entity_number = '173251355'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4695,
    total_contest_votes = 32663,
    winning_margin_votes = 552,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 564
  AND person_id = 883
  AND filer_entity_number = '264094774'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4423,
    total_contest_votes = 32663,
    winning_margin_votes = 280,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 565
  AND person_id = 884
  AND filer_entity_number = '969802876'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4503,
    total_contest_votes = 32663,
    winning_margin_votes = 360,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 563
  AND person_id = 882
  AND filer_entity_number = '261899005'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4333,
    total_contest_votes = 32663,
    winning_margin_votes = 190,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 562
  AND person_id = 881
  AND filer_entity_number = '658551761'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3619,
    total_contest_votes = 32663,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 922
  AND person_id = 1158
  AND filer_entity_number = '616313815'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3401,
    total_contest_votes = 32663,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 921
  AND person_id = 1157
  AND filer_entity_number = '492209396'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4143,
    total_contest_votes = 32663,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 920
  AND person_id = 401
  AND filer_entity_number = '945792399'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3546,
    total_contest_votes = 32663,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-29',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 923
  AND person_id = 1159
  AND filer_entity_number = '377989352'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1186,
    total_contest_votes = 2689,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1471
  AND person_id = 1705
  AND filer_entity_number = 'sos-2026-house-rockingham-3-chuck-heuer'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1503,
    total_contest_votes = 2689,
    winning_margin_votes = 317,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 868
  AND person_id = 392
  AND filer_entity_number = '277337596'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1545,
    total_contest_votes = 5182,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-30',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 566
  AND person_id = 885
  AND filer_entity_number = '463527162'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1873,
    total_contest_votes = 5182,
    winning_margin_votes = 328,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-30',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 925
  AND person_id = 44
  AND filer_entity_number = '601338948'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1764,
    total_contest_votes = 5182,
    winning_margin_votes = 219,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-30',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 924
  AND person_id = 1160
  AND filer_entity_number = '936766807'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3244,
    total_contest_votes = 7219,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2612
  AND person_id = 2523
  AND filer_entity_number = 'sos-2026-house-rockingham-32-kaley-dvorak'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3975,
    total_contest_votes = 7219,
    winning_margin_votes = 731,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-32',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 929
  AND person_id = 205
  AND filer_entity_number = '616636066'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-33',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 568
  AND person_id = 69
  AND filer_entity_number = '230769055'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3915,
    total_contest_votes = 8879,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1477
  AND person_id = 1711
  AND filer_entity_number = 'sos-2026-house-rockingham-34-jade-demio'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4964,
    total_contest_votes = 8879,
    winning_margin_votes = 1049,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-34',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 931
  AND person_id = 126
  AND filer_entity_number = '553833034'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 10225,
    total_contest_votes = 19377,
    winning_margin_votes = 1073,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 249
  AND person_id = 618
  AND filer_entity_number = '242235'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 9152,
    total_contest_votes = 19377,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-35',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 932
  AND person_id = 202
  AND filer_entity_number = '243593352'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4123,
    total_contest_votes = 8701,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-36',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 23
  AND person_id = 436
  AND filer_entity_number = '244318'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4578,
    total_contest_votes = 8701,
    winning_margin_votes = 455,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-36',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 933
  AND person_id = 206
  AND filer_entity_number = '633068463'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-37',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 569
  AND person_id = 887
  AND filer_entity_number = '281798487'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5206,
    total_contest_votes = 8880,
    winning_margin_votes = 1532,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-38',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 570
  AND person_id = 309
  AND filer_entity_number = '249672505'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3674,
    total_contest_votes = 8880,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-38',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 934
  AND person_id = 1163
  AND filer_entity_number = '270637768'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5203,
    total_contest_votes = 6992,
    winning_margin_votes = 3414,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 571
  AND person_id = 888
  AND filer_entity_number = '705701296'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1789,
    total_contest_votes = 6992,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-39',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 935
  AND person_id = 1164
  AND filer_entity_number = '276287039'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1747,
    total_contest_votes = 11005,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1472
  AND person_id = 1706
  AND filer_entity_number = 'sos-2026-house-rockingham-4-art-hunt'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1998,
    total_contest_votes = 11005,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1473
  AND person_id = 1707
  AND filer_entity_number = 'sos-2026-house-rockingham-4-christine-pierce'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2471,
    total_contest_votes = 11005,
    winning_margin_votes = 473,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 171
  AND person_id = 394
  AND filer_entity_number = '242162'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2408,
    total_contest_votes = 11005,
    winning_margin_votes = 410,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 869
  AND person_id = 393
  AND filer_entity_number = '209886711'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2381,
    total_contest_votes = 11005,
    winning_margin_votes = 383,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 870
  AND person_id = 254
  AND filer_entity_number = '467525257'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1727,
    total_contest_votes = 7396,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 524
  AND person_id = 853
  AND filer_entity_number = '905545151'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2156,
    total_contest_votes = 7396,
    winning_margin_votes = 429,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 525
  AND person_id = 150
  AND filer_entity_number = '757727901'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1842,
    total_contest_votes = 7396,
    winning_margin_votes = 115,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1504
  AND person_id = 1738
  AND filer_entity_number = 'sos-2026-house-rockingham-5-john-scully'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1671,
    total_contest_votes = 7396,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 165
  AND person_id = 551
  AND filer_entity_number = '244348'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1450,
    total_contest_votes = 2648,
    winning_margin_votes = 252,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 526
  AND person_id = 212
  AND filer_entity_number = '519203694'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1198,
    total_contest_votes = 2648,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 871
  AND person_id = 1132
  AND filer_entity_number = '776873851'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 955,
    total_contest_votes = 2448,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 50
  AND person_id = 463
  AND filer_entity_number = '244283'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1493,
    total_contest_votes = 2448,
    winning_margin_votes = 538,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 872
  AND person_id = 395
  AND filer_entity_number = '890696685'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 54
  AND person_id = 396
  AND filer_entity_number = '243674'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 874
  AND person_id = 1135
  AND filer_entity_number = '651455023'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Rockingham-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 28
  AND person_id = 441
  AND filer_entity_number = '244265'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 581
  AND person_id = 312
  AND filer_entity_number = '314944946'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 228
  AND person_id = 601
  AND filer_entity_number = '243602'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 580
  AND person_id = 24
  AND filer_entity_number = '477010659'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 579
  AND person_id = 85
  AND filer_entity_number = '178653023'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3986,
    total_contest_votes = 14141,
    winning_margin_votes = 1922,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 583
  AND person_id = 326
  AND filer_entity_number = '239485608'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4228,
    total_contest_votes = 14141,
    winning_margin_votes = 2164,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 584
  AND person_id = 5
  AND filer_entity_number = '836672157'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3863,
    total_contest_votes = 14141,
    winning_margin_votes = 1799,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 244
  AND person_id = 74
  AND filer_entity_number = '242427'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2064,
    total_contest_votes = 14141,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 943
  AND person_id = 1172
  AND filer_entity_number = '790178196'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3549,
    total_contest_votes = 22538,
    winning_margin_votes = 1333,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 585
  AND person_id = 417
  AND filer_entity_number = '951210585'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3643,
    total_contest_votes = 22538,
    winning_margin_votes = 1427,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 65
  AND person_id = 358
  AND filer_entity_number = '243561'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3564,
    total_contest_votes = 22538,
    winning_margin_votes = 1348,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 587
  AND person_id = 359
  AND filer_entity_number = '520047816'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3698,
    total_contest_votes = 22538,
    winning_margin_votes = 1482,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 105
  AND person_id = 508
  AND filer_entity_number = '244215'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2056,
    total_contest_votes = 22538,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 944
  AND person_id = 1173
  AND filer_entity_number = '390634089'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1821,
    total_contest_votes = 22538,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2750
  AND person_id = 2667
  AND filer_entity_number = 'sos-2026-house-strafford-12-omero-ambriz'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1991,
    total_contest_votes = 22538,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1511
  AND person_id = 1745
  AND filer_entity_number = 'sos-2026-house-strafford-12-paul-t-edgar'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2216,
    total_contest_votes = 22538,
    winning_margin_votes = NULL,
    seats_available = 4,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1512
  AND person_id = 1746
  AND filer_entity_number = 'sos-2026-house-strafford-12-philip-houde'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1490,
    total_contest_votes = 2380,
    winning_margin_votes = 600,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 22
  AND person_id = 36
  AND filer_entity_number = '243253'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 890,
    total_contest_votes = 2380,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 945
  AND person_id = 1174
  AND filer_entity_number = '379627109'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-14',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 589
  AND person_id = 16
  AND filer_entity_number = '239591227'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 590
  AND person_id = 898
  AND filer_entity_number = '263145955'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 591
  AND person_id = 89
  AND filer_entity_number = '923094131'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1566,
    total_contest_votes = 2225,
    winning_margin_votes = 907,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 592
  AND person_id = 313
  AND filer_entity_number = '342503508'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 659,
    total_contest_votes = 2225,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 946
  AND person_id = 1175
  AND filer_entity_number = '359633977'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5315,
    total_contest_votes = 28744,
    winning_margin_votes = 802,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 594
  AND person_id = 900
  AND filer_entity_number = '848583038'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5334,
    total_contest_votes = 28744,
    winning_margin_votes = 821,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 155
  AND person_id = 543
  AND filer_entity_number = '244353'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5452,
    total_contest_votes = 28744,
    winning_margin_votes = 939,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 595
  AND person_id = 901
  AND filer_entity_number = '156349020'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4012,
    total_contest_votes = 28744,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1513
  AND person_id = 1747
  AND filer_entity_number = 'sos-2026-house-strafford-19-james-higginbottom'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4118,
    total_contest_votes = 28744,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 949
  AND person_id = 1177
  AND filer_entity_number = '154960865'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4513,
    total_contest_votes = 28744,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 948
  AND person_id = 407
  AND filer_entity_number = '229563769'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2028,
    total_contest_votes = 7830,
    winning_margin_votes = 181,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 573
  AND person_id = 890
  AND filer_entity_number = '785033009'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2006,
    total_contest_votes = 7830,
    winning_margin_votes = 159,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 937
  AND person_id = 208
  AND filer_entity_number = '248066060'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1847,
    total_contest_votes = 7830,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 939
  AND person_id = 1168
  AND filer_entity_number = '558431848'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1949,
    total_contest_votes = 7830,
    winning_margin_votes = 102,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 938
  AND person_id = 268
  AND filer_entity_number = '528913497'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8713,
    total_contest_votes = 11457,
    winning_margin_votes = 5969,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 596
  AND person_id = 314
  AND filer_entity_number = '898332165'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2744,
    total_contest_votes = 11457,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 950
  AND person_id = 1178
  AND filer_entity_number = '643095201'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8807,
    total_contest_votes = 29278,
    winning_margin_votes = 4955,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 599
  AND person_id = 361
  AND filer_entity_number = '148752923'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8151,
    total_contest_votes = 29278,
    winning_margin_votes = 4299,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 598
  AND person_id = 902
  AND filer_entity_number = '529989433'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 8468,
    total_contest_votes = 29278,
    winning_margin_votes = 4616,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 597
  AND person_id = 363
  AND filer_entity_number = '214289130'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3852,
    total_contest_votes = 29278,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 951
  AND person_id = 1179
  AND filer_entity_number = '857383477'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 894,
    total_contest_votes = 2298,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1480
  AND person_id = 1714
  AND filer_entity_number = 'sos-2026-house-strafford-3-linda-r-adamo'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1404,
    total_contest_votes = 2298,
    winning_margin_votes = 510,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 52
  AND person_id = 405
  AND filer_entity_number = '242990'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3624,
    total_contest_votes = 19882,
    winning_margin_votes = 554,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 231
  AND person_id = 604
  AND filer_entity_number = '243669'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3713,
    total_contest_votes = 19882,
    winning_margin_votes = 643,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 574
  AND person_id = 891
  AND filer_entity_number = '281644732'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3840,
    total_contest_votes = 19882,
    winning_margin_votes = 770,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 237
  AND person_id = 609
  AND filer_entity_number = '244272'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2880,
    total_contest_votes = 19882,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 940
  AND person_id = 1169
  AND filer_entity_number = '760633036'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3070,
    total_contest_votes = 19882,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 285
  AND person_id = 647
  AND filer_entity_number = '242731'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2755,
    total_contest_votes = 19882,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1508
  AND person_id = 1742
  AND filer_entity_number = 'sos-2026-house-strafford-4-tanya-rich'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1323,
    total_contest_votes = 2316,
    winning_margin_votes = 330,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 2749
  AND person_id = 2666
  AND filer_entity_number = 'sos-2026-house-strafford-5-william-f-fessenden'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 993,
    total_contest_votes = 2316,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1509
  AND person_id = 1743
  AND filer_entity_number = 'sos-2026-house-strafford-5-jenny-wilson'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1203,
    total_contest_votes = 2191,
    winning_margin_votes = 215,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 576
  AND person_id = 893
  AND filer_entity_number = '326481976'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 988,
    total_contest_votes = 2191,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 941
  AND person_id = 406
  AND filer_entity_number = '214650279'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1069,
    total_contest_votes = 2008,
    winning_margin_votes = 130,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 577
  AND person_id = 362
  AND filer_entity_number = '303840631'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 939,
    total_contest_votes = 2008,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1510
  AND person_id = 1744
  AND filer_entity_number = 'sos-2026-house-strafford-7-eric-bourgeois'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1182,
    total_contest_votes = 2070,
    winning_margin_votes = 294,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 286
  AND person_id = 648
  AND filer_entity_number = '243718'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 888,
    total_contest_votes = 2070,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 942
  AND person_id = 269
  AND filer_entity_number = '545954774'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1043,
    total_contest_votes = 1726,
    winning_margin_votes = 360,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1482
  AND person_id = 1716
  AND filer_entity_number = 'sos-2026-house-strafford-9-nevin-dexter'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 683,
    total_contest_votes = 1726,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Strafford-9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 202
  AND person_id = 577
  AND filer_entity_number = '244358'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1476,
    total_contest_votes = 2066,
    winning_margin_votes = 886,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 600
  AND person_id = 129
  AND filer_entity_number = '602474495'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 590,
    total_contest_votes = 2066,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 952
  AND person_id = 1180
  AND filer_entity_number = '692971812'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1543,
    total_contest_votes = 2312,
    winning_margin_votes = 774,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 601
  AND person_id = 905
  AND filer_entity_number = '446957915'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 769,
    total_contest_votes = 2312,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 953
  AND person_id = 1181
  AND filer_entity_number = '731483865'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2062,
    total_contest_votes = 12885,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 603
  AND person_id = 907
  AND filer_entity_number = '989043696'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2035,
    total_contest_votes = 12885,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 46
  AND person_id = 459
  AND filer_entity_number = '244373'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1930,
    total_contest_votes = 12885,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 602
  AND person_id = 906
  AND filer_entity_number = '567651963'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2507,
    total_contest_votes = 12885,
    winning_margin_votes = 445,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 954
  AND person_id = 48
  AND filer_entity_number = '163387691'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2185,
    total_contest_votes = 12885,
    winning_margin_votes = 123,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 241
  AND person_id = 32
  AND filer_entity_number = '243734'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2166,
    total_contest_votes = 12885,
    winning_margin_votes = 104,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 955
  AND person_id = 210
  AND filer_entity_number = '591831919'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1090,
    total_contest_votes = 2430,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 223
  AND person_id = 596
  AND filer_entity_number = '244322'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1340,
    total_contest_votes = 2430,
    winning_margin_votes = 250,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 956
  AND person_id = 1184
  AND filer_entity_number = '224069825'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 1521,
    total_contest_votes = 2774,
    winning_margin_votes = 268,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 254
  AND person_id = 622
  AND filer_entity_number = '244247'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1253,
    total_contest_votes = 2774,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 957
  AND person_id = 271
  AND filer_entity_number = '544864085'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2258,
    total_contest_votes = 12808,
    winning_margin_votes = 249,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 604
  AND person_id = 908
  AND filer_entity_number = '601101082'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2400,
    total_contest_votes = 12808,
    winning_margin_votes = 391,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 37
  AND person_id = 10
  AND filer_entity_number = '242229'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 2435,
    total_contest_votes = 12808,
    winning_margin_votes = 426,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 605
  AND person_id = 909
  AND filer_entity_number = '295849666'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 2009,
    total_contest_votes = 12808,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 76
  AND person_id = 364
  AND filer_entity_number = '242347'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1781,
    total_contest_votes = 12808,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 958
  AND person_id = 1186
  AND filer_entity_number = '987645737'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 1925,
    total_contest_votes = 12808,
    winning_margin_votes = NULL,
    seats_available = 3,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 97
  AND person_id = 408
  AND filer_entity_number = '242283'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 3766,
    total_contest_votes = 7050,
    winning_margin_votes = 482,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 606
  AND person_id = 910
  AND filer_entity_number = '468506446'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3284,
    total_contest_votes = 7050,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 58
  AND person_id = 158
  AND filer_entity_number = '242099'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 5297,
    total_contest_votes = 18306,
    winning_margin_votes = 1105,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 607
  AND person_id = 318
  AND filer_entity_number = '208593589'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 4949,
    total_contest_votes = 18306,
    winning_margin_votes = 757,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 608
  AND person_id = 912
  AND filer_entity_number = '833819058'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 3868,
    total_contest_votes = 18306,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 959
  AND person_id = 1187
  AND filer_entity_number = '950825542'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 4192,
    total_contest_votes = 18306,
    winning_margin_votes = NULL,
    seats_available = 2,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=House&d=Sullivan-8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 250
  AND person_id = 619
  AND filer_entity_number = '242430'
  AND election_year = 2026
  AND office = 'State Representative';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 11361,
    total_contest_votes = 24348,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 21
  AND person_id = 435
  AND filer_entity_number = '242336'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 12987,
    total_contest_votes = 24348,
    winning_margin_votes = 1626,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=1',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 226
  AND person_id = 411
  AND filer_entity_number = '242102'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 14563,
    total_contest_votes = 27928,
    winning_margin_votes = 1198,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 310
  AND person_id = 672
  AND filer_entity_number = '789991635'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 13365,
    total_contest_votes = 27928,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=2',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 675
  AND person_id = 228
  AND filer_entity_number = '173301832'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 14387,
    total_contest_votes = 30332,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 311
  AND person_id = 274
  AND filer_entity_number = '690273243'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 15945,
    total_contest_votes = 30332,
    winning_margin_votes = 1558,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=3',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 216
  AND person_id = 412
  AND filer_entity_number = '242043'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 17866,
    total_contest_votes = 26288,
    winning_margin_votes = 9444,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 312
  AND person_id = 2
  AND filer_entity_number = '875001247'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 8422,
    total_contest_votes = 26288,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=4',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 194
  AND person_id = 572
  AND filer_entity_number = '243665'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 21132,
    total_contest_votes = 28394,
    winning_margin_votes = 13870,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 313
  AND person_id = 167
  AND filer_entity_number = '858258029'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 7262,
    total_contest_votes = 28394,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=5',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 676
  AND person_id = 980
  AND filer_entity_number = '398701900'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 11456,
    total_contest_votes = 23701,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 314
  AND person_id = 676
  AND filer_entity_number = '962406591'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 12245,
    total_contest_votes = 23701,
    winning_margin_votes = 789,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=6',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 677
  AND person_id = 122
  AND filer_entity_number = '111786502'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 13174,
    total_contest_votes = 25459,
    winning_margin_votes = 889,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 69
  AND person_id = 480
  AND filer_entity_number = '243715'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12285,
    total_contest_votes = 25459,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=7',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 678
  AND person_id = 125
  AND filer_entity_number = '761607929'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12150,
    total_contest_votes = 24689,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 315
  AND person_id = 677
  AND filer_entity_number = '751622771'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 12539,
    total_contest_votes = 24689,
    winning_margin_votes = 389,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=8',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 679
  AND person_id = 192
  AND filer_entity_number = '243341920'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 14352,
    total_contest_votes = 26769,
    winning_margin_votes = 1935,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 316
  AND person_id = 678
  AND filer_entity_number = '447358728'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12417,
    total_contest_votes = 26769,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=9',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 680
  AND person_id = 168
  AND filer_entity_number = '641982618'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = NULL,
    total_contest_votes = NULL,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=10',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 317
  AND person_id = 229
  AND filer_entity_number = '378188395'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 16651,
    total_contest_votes = 28689,
    winning_margin_votes = 4613,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 318
  AND person_id = 679
  AND filer_entity_number = '373343661'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12038,
    total_contest_votes = 28689,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=11',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 681
  AND person_id = 413
  AND filer_entity_number = '301965427'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 14701,
    total_contest_votes = 28228,
    winning_margin_votes = 1174,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 146
  AND person_id = 537
  AND filer_entity_number = '243692'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 13527,
    total_contest_votes = 28228,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=12',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 682
  AND person_id = 77
  AND filer_entity_number = '146206810'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 12210,
    total_contest_votes = 18984,
    winning_margin_votes = 5436,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 319
  AND person_id = 144
  AND filer_entity_number = '416180817'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 6774,
    total_contest_votes = 18984,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=13',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 683
  AND person_id = 985
  AND filer_entity_number = '871995250'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 18751,
    total_contest_votes = 26223,
    winning_margin_votes = 11279,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 321
  AND person_id = 414
  AND filer_entity_number = '256967548'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 7472,
    total_contest_votes = 26223,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=15',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 685
  AND person_id = 986
  AND filer_entity_number = '162279685'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 13386,
    total_contest_votes = 25505,
    winning_margin_votes = 1267,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 323
  AND person_id = 683
  AND filer_entity_number = '515912536'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12119,
    total_contest_votes = 25505,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=16',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 687
  AND person_id = 261
  AND filer_entity_number = '990979962'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12681,
    total_contest_votes = 26448,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 324
  AND person_id = 684
  AND filer_entity_number = '645425735'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 13767,
    total_contest_votes = 26448,
    winning_margin_votes = 1086,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=17',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 688
  AND person_id = 231
  AND filer_entity_number = '542538255'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 10709,
    total_contest_votes = 19467,
    winning_margin_votes = 1951,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 325
  AND person_id = 685
  AND filer_entity_number = '556927263'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 8758,
    total_contest_votes = 19467,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=18',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 690
  AND person_id = 415
  AND filer_entity_number = '149084562'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 11514,
    total_contest_votes = 24275,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 326
  AND person_id = 686
  AND filer_entity_number = '476033845'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 12761,
    total_contest_votes = 24275,
    winning_margin_votes = 1247,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=19',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 691
  AND person_id = 76
  AND filer_entity_number = '248739159'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 11203,
    total_contest_votes = 17017,
    winning_margin_votes = 5389,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 327
  AND person_id = 416
  AND filer_entity_number = '802932288'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 5814,
    total_contest_votes = 17017,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=20',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 692
  AND person_id = 989
  AND filer_entity_number = '213123639'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 20447,
    total_contest_votes = 27604,
    winning_margin_votes = 13290,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 329
  AND person_id = 169
  AND filer_entity_number = '260959983'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 7157,
    total_contest_votes = 27604,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=21',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1483
  AND person_id = 1717
  AND filer_entity_number = 'sos-2026-senate-state-21-jeffrey-berlin'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12096,
    total_contest_votes = 27363,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 152
  AND person_id = 541
  AND filer_entity_number = '244269'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 15267,
    total_contest_votes = 27363,
    winning_margin_votes = 3171,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=22',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 693
  AND person_id = 232
  AND filer_entity_number = '888886807'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12518,
    total_contest_votes = 28630,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 330
  AND person_id = 689
  AND filer_entity_number = '213831605'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 16112,
    total_contest_votes = 28630,
    winning_margin_votes = 3594,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=23',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 694
  AND person_id = 124
  AND filer_entity_number = '113753840'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'active',
    election_outcome = 'won_general',
    votes_received = 19403,
    total_contest_votes = 32084,
    winning_margin_votes = 6722,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 331
  AND person_id = 230
  AND filer_entity_number = '514928793'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_person_candidate_roles
SET status = 'lost_general',
    election_outcome = 'lost_general',
    votes_received = 12681,
    total_contest_votes = 32084,
    winning_margin_votes = NULL,
    seats_available = 1,
    election_result_source = 'https://www.multistate.us/elections/district.html?st=NH&chamber=Senate&d=24',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 695
  AND person_id = 990
  AND filer_entity_number = '454539192'
  AND election_year = 2026
  AND office = 'State Senate';

UPDATE d1_people
SET is_2026_candidate = CASE WHEN EXISTS (
      SELECT 1
      FROM d1_person_candidate_roles active_role
      WHERE active_role.person_id = d1_people.id
        AND active_role.election_year = 2026
        AND active_role.status = 'active'
    ) THEN 1 ELSE 0 END,
    updated_at = CURRENT_TIMESTAMP
WHERE id IN (
  SELECT DISTINCT person_id
  FROM d1_person_candidate_roles
  WHERE election_year = 2026
    AND status IN ('active', 'lost_general')
);

