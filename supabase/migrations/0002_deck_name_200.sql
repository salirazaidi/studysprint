-- Deck names may be up to 200 characters (was 100 in 0001).
alter table decks drop constraint decks_name_check;
alter table decks
  add constraint decks_name_check check (char_length(name) between 1 and 200);
