-- =====================================================
-- EMLL ActivityHub Pro - Seed Data
-- All hardcoded data extracted from the application
-- Created: 2025-11-07
-- =====================================================

-- Clear existing data (in reverse order of dependencies)
DELETE FROM board_cards;
DELETE FROM board_columns;
DELETE FROM boards;
DELETE FROM project_team_members;
DELETE FROM projects;
DELETE FROM notes;
DELETE FROM notifications;
DELETE FROM events;
DELETE FROM activities;
DELETE FROM users;

-- =====================================================
-- SEED USERS
-- =====================================================
-- Note: In production, passwords should be hashed using bcrypt
INSERT INTO users (id, username, password, full_name, role, department) VALUES
('1', 'admin', 'admin123', 'Admin User', 'admin', 'Management'),
('u_client_mgr', 'client_mgr', 'client123', 'Engineering Managers LLC Rep', 'client', 'Marketing'),
('u_abn_consult', 'abn_consult', 'abn123', 'ABN Consulting Rep', 'vendor', 'Consulting'),
('u_gama_rep', 'gama_rep', 'gama123', 'Gama Designs Rep', 'vendor', 'Design'),
('u_vision_media_rep', 'vision_media_rep', 'vision123', 'Vision Media Rep', 'vendor', 'Media'),
('u_client_ws', 'client_ws', 'ws123', 'Web Savvy''s Rep', 'client', 'Marketing'),
('u_tauras_rep', 'tauras_rep', 'tauras123', 'Tauras Rock Creations Rep', 'vendor', 'Advertising');

-- =====================================================
-- SEED PROJECTS
-- =====================================================
INSERT INTO projects (id, name, status, client, start_date, end_date) VALUES
('proj_abn', 'ABN Consulting – Pitch Deck Content Creation', 'completed', 'Engineering Managers LLC', '2023-01-05', '2023-01-05'),
('proj_gama', 'Gama Designs – Advertising & Rebranding', 'completed', 'Engineering Managers LLC', '2023-03-25', '2023-07-03'),
('proj_vision', 'Vision Media – Website & SEO', 'completed', 'Engineering Managers LLC', '2023-03-10', '2023-09-12'),
('proj_ws_tauras', 'Web Savvy''s – Sponsorship Advertising', 'completed', 'Web Savvy''s', '2023-01-15', '2023-03-21');

-- =====================================================
-- SEED PROJECT TEAM MEMBERS
-- =====================================================
INSERT INTO project_team_members (project_id, username, team_member_name) VALUES
('proj_abn', 'client_mgr', 'Engineering Managers LLC Rep'),
('proj_abn', 'abn_consult', 'ABN Consulting Rep'),
('proj_gama', 'client_mgr', 'Engineering Managers LLC Rep'),
('proj_gama', 'gama_rep', 'Gama Designs Rep'),
('proj_vision', 'client_mgr', 'Engineering Managers LLC Rep'),
('proj_vision', 'vision_media_rep', 'Vision Media Rep'),
('proj_ws_tauras', 'client_ws', 'Web Savvy''s Rep'),
('proj_ws_tauras', 'tauras_rep', 'Tauras Rock Creations Rep');

-- =====================================================
-- SEED ACTIVITIES
-- =====================================================

-- Phase 1: Initial Interaction (12/28/2022) - Engineering Managers LLC
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20221228_1', 'Inquiry about advertising & branding support', '', '2022-12-28 09:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20221228_2', 'ABN Consulting: availability for consultation on pitch deck content', '', '2022-12-28 10:00:00', 'ABN Consulting Rep', 'abn_consult'),
('act_20221228_3', 'Agreement to hold a kickoff meeting', '', '2022-12-28 11:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Phase 2: Meeting Invite & Scheduling (1/2/2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230102_1', 'Sent meeting invite: Pitch Deck Advertising Scope Discussion', 'Virtual', '2023-01-02 09:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230102_2', 'ABN Consulting confirmed attendance', '', '2023-01-02 10:00:00', 'ABN Consulting Rep', 'abn_consult');

-- Phase 3: Engagement with ABN Consulting (1/5/2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230105_1', 'Presentation content creation & review for pitch deck', '', '2023-01-05 09:00:00', 'ABN Consulting Rep', 'abn_consult'),
('act_20230105_2', 'Invoice issued: $2,500', '', '2023-01-05 12:00:00', 'ABN Consulting Rep', 'abn_consult'),
('act_20230105_3', 'Shared deliverables via email', '', '2023-01-05 13:00:00', 'ABN Consulting Rep', 'abn_consult'),
('act_20230105_4', 'Confirmed satisfaction and marked as completed', '', '2023-01-05 15:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Phase 4: Expansion to Gama Designs (3/25/2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230325_1', 'Reached out for broader online advertising campaigns', '', '2023-03-25 09:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230325_2', 'Gama Designs responded with proposal draft', '', '2023-03-25 10:00:00', 'Gama Designs Rep', 'gama_rep'),
('act_20230403_1', 'Online advertising campaigns (Invoice: $4,500)', '', '2023-04-03 10:00:00', 'Gama Designs Rep', 'gama_rep'),
('act_20230501_1', 'Content creation & graphics (Invoice: $5,200)', '', '2023-05-01 10:00:00', 'Gama Designs Rep', 'gama_rep'),
('act_20230703_1', 'Comprehensive rebranding campaign (Invoice: $8,238)', '', '2023-07-03 10:00:00', 'Gama Designs Rep', 'gama_rep');

-- Phase 5: Engagement with Vision Media (3/10/2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230310_1', 'Requested proposals for website enhancement & SEO', '', '2023-03-10 09:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230310_2', 'Vision Media provided multi-phase plan', '', '2023-03-10 10:00:00', 'Vision Media Rep', 'vision_media_rep'),
('act_20230313_1', 'Website design & brand refresh (Invoice: $8,500)', '', '2023-03-13 10:00:00', 'Vision Media Rep', 'vision_media_rep'),
('act_20230519_1', 'New website content (Invoice: $4,500)', '', '2023-05-19 10:00:00', 'Vision Media Rep', 'vision_media_rep'),
('act_20230601_1', 'Full website development & SEO optimization (Invoice: $8,000)', '', '2023-06-01 10:00:00', 'Vision Media Rep', 'vision_media_rep'),
('act_20230912_1', 'SEO optimization with new services (Invoice: $7,000)', '', '2023-09-12 10:00:00', 'Vision Media Rep', 'vision_media_rep');

-- Web Savvy's - Tauras Rock Creations Engagement
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230115_ws_1', 'Inquiry regarding sponsorship & brand promotion opportunities', '', '2023-01-15 09:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_20230115_ws_2', 'Proposed sponsorship-based brand promotion packages', '', '2023-01-15 10:00:00', 'Tauras Rock Creations Rep', 'tauras_rep'),
('act_20230120_ws_1', 'Sent invite: Sponsorship Advertising Strategy Kickoff', 'Virtual', '2023-01-20 09:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_20230120_ws_2', 'Confirmed participation for kickoff meeting', '', '2023-01-20 10:00:00', 'Tauras Rock Creations Rep', 'tauras_rep'),
('act_20230124_ws_1', 'Sponsorship campaign execution (Invoice: $5,500)', '', '2023-01-24 10:00:00', 'Tauras Rock Creations Rep', 'tauras_rep'),
('act_20230223_ws_1', 'Expanded sponsorship deliverables (Invoice: $6,000)', '', '2023-02-23 10:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_20230321_ws_1', 'Extended sponsorship rollout (Invoice: $8,000)', '', '2023-03-21 10:00:00', 'Tauras Rock Creations Rep', 'tauras_rep');

-- Engineering Managers LLC: Travel Meals & Meetings (Qatar - Jan 2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230109_emll_lulucenter', 'Client meal during business trip — LULUCENTER (Zeeshan Malik & Tahir Malik)', 'Doha, Qatar', '2023-01-09 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230110_emll_lulucenter', 'Client meal during business trip — LULUCENTER (Imran Malik)', 'Doha, Qatar', '2023-01-10 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230113_emll_lulucenter', 'Business Event: Meal & Prep at Al Sadd Regency 14 — client meet & greet (Multiple Client Representatives)', 'Doha, Qatar', '2023-01-13 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230114_emll_lulucenter', 'Business Event: Meal & Prep at Al Sadd Regency 14 — client meet & greet (Yaleed Al Ahmed)', 'Doha, Qatar', '2023-01-14 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230116_emll_lulucenter', 'Client meal during business trip — LULUCENTER', 'Doha, Qatar', '2023-01-16 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230118_emll_festivalcity', 'Client meal during business trip — Doha Festival City (Abdel Hamid, Thamer Kuwair)', 'Doha, Qatar', '2023-01-18 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230130_emll_lulucenter', 'Business Event: Meal & Prep at Al Sadd Regency 14 — client meet & greet (Multiple Client Representatives)', 'Doha, Qatar', '2023-01-30 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Engineering Managers LLC: Travel Meals & Meetings (Qatar - Jul 2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230704_emll_hatay', 'Client meal during business trip — Hatay Medeniyetler Sofrası', 'Doha, Qatar', '2023-07-04 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230710_emll_foodcity', 'Client snack during business trip — Food City Mini Mart', 'Doha, Qatar', '2023-07-10 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230715_emll_tchetche', 'Client meal during business trip — TCHE TCHE Express Rest', 'Doha, Qatar', '2023-07-15 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230716_emll_albawadi', 'Client meal during business trip — Premium Rem Al Bawadi', 'Doha, Qatar', '2023-07-16 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230722_emll_papajohns', 'Client meal during business trip — Papa Johns', 'Doha, Qatar', '2023-07-22 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230723_emll_pastrochics', 'Client meal during business trip — Pastrochics Restaurant', 'Doha, Qatar', '2023-07-23 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230725_emll_dohaoasis_coffee', 'Client Coffee — Doha Oasis', 'Doha, Qatar', '2023-07-25 10:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230725_emll_dohaoasis_meal', 'Client meal during business trip — Doha Oasis', 'Doha, Qatar', '2023-07-25 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230725_emll_planethollywood', 'Client meal during business trip — Planet Hollywood', 'Doha, Qatar', '2023-07-25 19:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Engineering Managers LLC: Travel Meals & Meetings (Qatar - Aug 2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230808_emll_paulcafe', 'Client meal during business trip — Paul Cafe', 'Doha, Qatar', '2023-08-08 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Engineering Managers LLC: Travel Meals & Meetings (Austin, TX - Sep 2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20230903_emll_velvettaco', 'Client meal during business trip with prospective freelance vendor partners — Velvet Taco (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-03 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230903_emll_velvetjoes', 'Client meal during business trip with prospective freelance vendor partners — Velvet Joe''s BCR (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-03 18:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230903_emll_amysicecreams', 'Meal with prospective freelance vendor partners — Amy''s Ice Creams (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-03 20:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230904_emll_austinbombsprings', 'Meal with prospective freelance vendor partners — Austin Bomb Springs (Hamza Azhar, Nouman Shah)', 'Austin, TX', '2023-09-04 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230904_emll_austberry', 'Meal with prospective freelance vendor partners — Aust Berry Austin (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-04 14:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230904_emll_amysicecreams2', 'Meal with prospective freelance vendor partners — Amy''s Ice Creams (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-04 16:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230904_emll_bombsprings2', 'Meal with prospective freelance vendor partners — Austin Bomb Springs (Hamza Azhar, Nouman Shah)', 'Austin, TX', '2023-09-04 18:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230904_emll_countyline', 'Client meal during business trip with prospective freelance vendor partners — The County Line (Hamza Azhar, Nouman Shah, Bilal Javed)', 'Austin, TX', '2023-09-04 20:00:00', 'Engineering Managers LLC Rep', 'client_mgr'),
('act_20230905_emll_amysicecreams', 'Client meal during business trip — Amy''s Ice Creams', 'Austin, TX', '2023-09-05 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Engineering Managers LLC: Travel Meals & Meetings (Las Vegas - Dec 2023)
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_20231226_emll_elgordo', 'Client meal during business trip — El Gordo', 'Las Vegas, NV', '2023-12-26 12:00:00', 'Engineering Managers LLC Rep', 'client_mgr');

-- Web Savvy's: Travel & Client Meetings 2023
INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES
('act_ws_20230104', 'Business development coffee — GO FRESH CAFE DOHA (The Mentors Trading)', 'Doha, Qatar', '2023-01-04 11:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230109', 'Business development coffee — GO FRESH CAFE DOHA (The Mentors Trading)', 'Doha, Qatar', '2023-01-09 10:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230114', 'Business lunch meeting — LAMAZANI CAFE DOHA (Powertech Trading WLL)', 'Doha, Qatar', '2023-01-14 13:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230123', 'Business dinner meeting — TALABAT (Hyper Tech)', 'Doha, Qatar', '2023-01-23 19:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230205', 'Business lunch meeting — TALABAT (Smart Energy Trading)', 'Doha, Qatar', '2023-02-05 12:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230210', 'Business dinner meeting — TALABAT (The Mentors Trading)', 'Doha, Qatar', '2023-02-10 19:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230302', 'Business snack during meeting — RIVER ISLAND (MRA Centre)', 'Oslo, Norway', '2023-03-02 15:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230318', 'Business dinner meeting — NATIONAL BIRYANI HOUSE (MRA Centre)', 'Doha, Qatar', '2023-03-18 18:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230327', 'Business lunch meeting — ORIENTAL RESTAURANT (MRA Centre)', 'Doha, Qatar', '2023-03-27 12:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230521', 'Business coffee — FLOYD GRENSEN GREENENS 3 (MRA Centre)', 'Oslo, Norway', '2023-05-21 10:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230608', 'Business development coffee — VILLAGE-INN REST (MRA Centre)', 'Doha, Qatar', '2023-06-08 09:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230713', 'Business dinner meeting — REMETARIAN KEBAB HOUSE (The Mentors Trading)', 'Doha, Qatar', '2023-07-13 20:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230723', 'Business dinner meeting — TALABAT (JAS Businesses Systems)', 'Doha, Qatar', '2023-07-23 19:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230812', 'Business coffee — DOHA OASIS REAL ESTATE (US Businesses Systems)', 'Doha, Qatar', '2023-08-12 10:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230903', 'Business lunch meeting — VELVET TACO (Tanzeel Hussain, Waqas Asif)', 'Austin, TX', '2023-09-03 12:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20230904', 'Business dinner meeting — AUST BERRY AUSTIN (Tanzeel, Waqas, Hamza)', 'Austin, TX', '2023-09-04 19:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20231215', 'Business strategy meal — BELLAGIO (Park View City Developers)', 'Las Vegas, NV', '2023-12-15 18:30:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20231216', 'Business dinner meeting — HELL''S KITCHEN LAS VEGAS LV (Eighteen Team)', 'Las Vegas, NV', '2023-12-16 20:00:00', 'Web Savvy''s Rep', 'client_ws'),
('act_ws_20231229', 'Business meeting meal — SALT & STRAW ICE (Eighteen)', 'Los Angeles, CA', '2023-12-29 14:00:00', 'Web Savvy''s Rep', 'client_ws');

-- =====================================================
-- SEED EVENTS (CALENDAR)
-- =====================================================

-- Calendar Invite Events
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20230102_pitchdeck', 'Pitch Deck Advertising Scope Discussion', '2023-01-02 09:30:00', 'Virtual', 'client_mgr'),
('evt_20230120_ws_kickoff', 'Sponsorship Advertising Strategy Kickoff', '2023-01-20 09:30:00', 'Virtual', 'client_ws');

-- Engineering Managers LLC Calendar Entries (Qatar - Jan 2023)
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20230109_emll_lulucenter', 'Client meal — LULUCENTER (Zeeshan & Tahir Malik)', '2023-01-09 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230110_emll_lulucenter', 'Client meal — LULUCENTER (Imran Malik)', '2023-01-10 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230113_emll_al_sadd_regency', 'Business Event: Al Sadd Regency 14 — meet & greet', '2023-01-13 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230114_emll_al_sadd_regency', 'Business Event: Al Sadd Regency 14 — meet & greet (Yaleed Al Ahmed)', '2023-01-14 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230116_emll_lulucenter', 'Client meal — LULUCENTER', '2023-01-16 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230118_emll_festival_city', 'Client meal — Doha Festival City (Abdel Hamid, Thamer Kuwair)', '2023-01-18 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230130_emll_al_sadd_regency', 'Business Event: Al Sadd Regency 14 — meet & greet (Multiple Clients)', '2023-01-30 12:00:00', 'Doha, Qatar', 'client_mgr');

-- Engineering Managers LLC Calendar Entries (Qatar - Jul 2023)
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20230704_emll_hatay', 'Client meal — Hatay Medeniyetler Sofrası', '2023-07-04 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230710_emll_foodcity', 'Client snack — Food City Mini Mart', '2023-07-10 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230715_emll_tchetche', 'Client meal — TCHE TCHE Express Rest', '2023-07-15 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230716_emll_albawadi', 'Client meal — Premium Rem Al Bawadi', '2023-07-16 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230722_emll_papajohns', 'Client meal — Papa Johns', '2023-07-22 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230723_emll_pastrochics', 'Client meal — Pastrochics Restaurant', '2023-07-23 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230725_emll_dohaoasis_coffee', 'Client Coffee — Doha Oasis', '2023-07-25 10:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230725_emll_dohaoasis_meal', 'Client meal — Doha Oasis', '2023-07-25 12:00:00', 'Doha, Qatar', 'client_mgr'),
('evt_20230725_emll_planethollywood', 'Client meal — Planet Hollywood', '2023-07-25 19:00:00', 'Doha, Qatar', 'client_mgr');

-- Engineering Managers LLC Calendar Entries (Qatar - Aug 2023)
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20230808_emll_paulcafe', 'Client meal — Paul Cafe', '2023-08-08 12:00:00', 'Doha, Qatar', 'client_mgr');

-- Engineering Managers LLC Calendar Entries (Austin, TX - Sep 2023)
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20230903_emll_velvettaco', 'Client meal w/ prospective partners — Velvet Taco (Tanzeel, Waqas)', '2023-09-03 12:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230903_emll_velvetjoes', 'Client meal w/ prospective partners — Velvet Joe''s BCR (Tanzeel, Waqas)', '2023-09-03 18:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230903_emll_amysicecreams', 'Meal w/ prospective partners — Amy''s Ice Creams (Tanzeel, Waqas)', '2023-09-03 20:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230904_emll_austinbombsprings', 'Meal w/ prospective partners — Austin Bomb Springs (Hamza, Nouman)', '2023-09-04 12:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230904_emll_austberry', 'Meal w/ prospective partners — Aust Berry Austin (Tanzeel, Waqas)', '2023-09-04 14:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230904_emll_amysicecreams2', 'Meal w/ prospective partners — Amy''s Ice Creams (Tanzeel, Waqas)', '2023-09-04 16:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230904_emll_bombsprings2', 'Meal w/ prospective partners — Austin Bomb Springs (Hamza, Nouman)', '2023-09-04 18:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230904_emll_countyline', 'Client meal w/ prospective partners — The County Line (Hamza, Nouman, Bilal)', '2023-09-04 20:00:00', 'Austin, TX', 'client_mgr'),
('evt_20230905_emll_amysicecreams', 'Client meal — Amy''s Ice Creams', '2023-09-05 12:00:00', 'Austin, TX', 'client_mgr');

-- Engineering Managers LLC Calendar Entries (Las Vegas - Dec 2023)
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_20231226_emll_elgordo', 'Client meal — El Gordo', '2023-12-26 12:00:00', 'Las Vegas, NV', 'client_mgr');

-- Web Savvy's Calendar Entries 2023
INSERT INTO events (id, title, datetime, location, username) VALUES
('evt_ws_20230104', 'Coffee — GO FRESH CAFE DOHA', '2023-01-04 11:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230109', 'Coffee — GO FRESH CAFE DOHA', '2023-01-09 10:30:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230114', 'Lunch — LAMAZANI CAFE DOHA', '2023-01-14 13:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230123', 'Dinner — TALABAT', '2023-01-23 19:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230205', 'Lunch — TALABAT', '2023-02-05 12:30:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230210', 'Dinner — TALABAT', '2023-02-10 19:30:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230302', 'Snack — RIVER ISLAND', '2023-03-02 15:00:00', 'Oslo, Norway', 'client_ws'),
('evt_ws_20230318', 'Dinner — NATIONAL BIRYANI HOUSE', '2023-03-18 18:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230327', 'Lunch — ORIENTAL RESTAURANT', '2023-03-27 12:30:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230521', 'Coffee — FLOYD GRENSEN GREENENS 3', '2023-05-21 10:00:00', 'Oslo, Norway', 'client_ws'),
('evt_ws_20230608', 'Coffee — VILLAGE-INN REST', '2023-06-08 09:30:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230713', 'Dinner — REMETARIAN KEBAB HOUSE', '2023-07-13 20:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230723', 'Dinner — TALABAT', '2023-07-23 19:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230812', 'Coffee — DOHA OASIS REAL ESTATE', '2023-08-12 10:00:00', 'Doha, Qatar', 'client_ws'),
('evt_ws_20230903', 'Lunch — VELVET TACO', '2023-09-03 12:00:00', 'Austin, TX', 'client_ws'),
('evt_ws_20230904', 'Dinner — AUST BERRY AUSTIN', '2023-09-04 19:00:00', 'Austin, TX', 'client_ws'),
('evt_ws_20231215', 'Strategy Meal — BELLAGIO', '2023-12-15 18:30:00', 'Las Vegas, NV', 'client_ws'),
('evt_ws_20231216', 'Dinner — HELL''S KITCHEN LAS VEGAS LV', '2023-12-16 20:00:00', 'Las Vegas, NV', 'client_ws'),
('evt_ws_20231229', 'Meeting Meal — SALT & STRAW ICE', '2023-12-29 14:00:00', 'Los Angeles, CA', 'client_ws');

-- =====================================================
-- SEED BOARDS (Kanban Boards)
-- =====================================================

-- Board 1: Web Savvy's Sponsorship
INSERT INTO boards (id, name) VALUES ('board_ws', 'Sponsorship Advertising — Web Savvy''s');

INSERT INTO board_columns (id, board_id, name, position) VALUES
('todo_ws', 'board_ws', 'To Do', 1),
('inprogress_ws', 'board_ws', 'In Progress', 2),
('done_ws', 'board_ws', 'Done', 3);

INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position) VALUES
('card_ws_1', 'todo_ws', 'Proposed sponsorship packages', 'Prepare package details', 'Tauras Rock Creations Rep', 'high', 1),
('card_ws_2', 'todo_ws', 'Kickoff meeting prep', 'Agenda and materials', 'Web Savvy''s Rep', 'medium', 2),
('card_ws_3', 'inprogress_ws', 'Sponsorship campaign execution', 'Executing agreed deliverables', 'Tauras Rock Creations Rep', 'high', 1),
('card_ws_4', 'done_ws', 'Expanded sponsorship deliverables', 'Additional scope delivered', 'Web Savvy''s Rep', 'medium', 1),
('card_ws_5', 'done_ws', 'Extended sponsorship rollout', 'Final rollout completed', 'Tauras Rock Creations Rep', 'medium', 2);

-- Board 2: Gama Designs
INSERT INTO boards (id, name) VALUES ('board_gama', 'Online Advertising — Gama Designs');

INSERT INTO board_columns (id, board_id, name, position) VALUES
('todo_gama', 'board_gama', 'To Do', 1),
('inprogress_gama', 'board_gama', 'In Progress', 2),
('done_gama', 'board_gama', 'Done', 3);

INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position) VALUES
('card_gama_1', 'todo_gama', 'Proposal draft', 'Draft broader online campaigns', 'Gama Designs Rep', 'medium', 1),
('card_gama_2', 'inprogress_gama', 'Online advertising campaigns', 'Multi-channel execution', 'Gama Designs Rep', 'high', 1),
('card_gama_3', 'inprogress_gama', 'Content creation & graphics', 'Assets production', 'Gama Designs Rep', 'medium', 2),
('card_gama_4', 'done_gama', 'Comprehensive rebranding campaign', 'Branding refresh completed', 'Gama Designs Rep', 'high', 1);

-- Board 3: Vision Media
INSERT INTO boards (id, name) VALUES ('board_vm', 'Website & SEO — Vision Media');

INSERT INTO board_columns (id, board_id, name, position) VALUES
('todo_vm', 'board_vm', 'To Do', 1),
('inprogress_vm', 'board_vm', 'In Progress', 2),
('done_vm', 'board_vm', 'Done', 3);

INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position) VALUES
('card_vm_1', 'todo_vm', 'Multi‑phase plan', 'Plan phases outlined', 'Vision Media Rep', 'medium', 1),
('card_vm_2', 'inprogress_vm', 'Website design & brand refresh', 'Design iteration', 'Vision Media Rep', 'high', 1),
('card_vm_3', 'inprogress_vm', 'New website content', 'Copy and media updates', 'Vision Media Rep', 'medium', 2),
('card_vm_4', 'done_vm', 'Full website development & SEO optimization', 'Deployment and SEO', 'Vision Media Rep', 'high', 1),
('card_vm_5', 'done_vm', 'SEO optimization with new services', 'Enhancements completed', 'Vision Media Rep', 'medium', 2);

-- Board 4: ABN Consulting
INSERT INTO boards (id, name) VALUES ('board_abn', 'Pitch Deck — ABN Consulting');

INSERT INTO board_columns (id, board_id, name, position) VALUES
('todo_abn', 'board_abn', 'To Do', 1),
('inprogress_abn', 'board_abn', 'In Progress', 2),
('done_abn', 'board_abn', 'Done', 3);

INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position) VALUES
('card_abn_1', 'todo_abn', 'Presentation content creation & review', 'Prepare deck content', 'ABN Consulting Rep', 'high', 1),
('card_abn_2', 'inprogress_abn', 'Shared deliverables via email', 'Materials sent', 'ABN Consulting Rep', 'medium', 1),
('card_abn_3', 'done_abn', 'Invoice issued: $2,500', 'Payment processed', 'ABN Consulting Rep', 'low', 1),
('card_abn_4', 'done_abn', 'Confirmed satisfaction and completed', 'Marked as complete', 'Engineering Managers LLC Rep', 'low', 2);

-- =====================================================
-- SEED NOTIFICATIONS
-- =====================================================
INSERT INTO notifications (id, message, type, timestamp, read, user_id) VALUES
('notif_1', 'Welcome to ActivityHub Pro!', 'info', CURRENT_TIMESTAMP, FALSE, NULL);

-- =====================================================
-- END OF SEED DATA
-- =====================================================

-- Verify data counts
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Projects', COUNT(*) FROM projects
UNION ALL
SELECT 'Activities', COUNT(*) FROM activities
UNION ALL
SELECT 'Events', COUNT(*) FROM events
UNION ALL
SELECT 'Boards', COUNT(*) FROM boards
UNION ALL
SELECT 'Board Columns', COUNT(*) FROM board_columns
UNION ALL
SELECT 'Board Cards', COUNT(*) FROM board_cards
UNION ALL
SELECT 'Notifications', COUNT(*) FROM notifications;
