create table users(
    id serial primary key,
    name varchar(100) not null,
    email varchar(100) unique not null,
    password text not null,
    created_at timestamp default now()
);

create table books (
  id serial primary key,
  title varchar(200) not null,
  author varchar(100),
  category varchar(100),
  user_id integer not null,
  created_at timestamp default now(),

  constraint fk_user
    foreign key (user_id)
    references users(id)
    on delete cascade
);