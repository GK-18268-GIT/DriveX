Create Table users (
    id              SERIAL Primary Key,
    username        Varchar(50) Not Null,
    email           Varchar(100) Unique Not Null,
    password_hash   Varchar(255) Not Null,
    role            Varchar(20) Not Null Default 'CUSTOMER',
    nic             Varchar(20) Unique,
    address         Varchar(200) Not Null,
    telephone       Varchar(15) Not Null,
    created_at      Timestamp Not Null Default Now()
);