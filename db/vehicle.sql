Create Table vehicle_types (
    id         SERIAL Primary Key,
    code       Varchar(10) Unique Not Null, -- 'SMALL_CAR'
    label      Varchar(30) Not Null, -- 'Bike (1 seater)', 'Tuk-Tuk (2 seater)', 'Small Car (5 seater)', 'Large Car (7 seater)', 'Van (10 seater)'
    capacity   Integer Not Null Check (capacity > 0)
);

Create Table vehicle_data (--register a new vehicle 
    id                 SERIAL Primary Key,
    vehicle_type_id    Integer Not Null References vehicle_types(id),
    vehicle_id         Varchar(30) Unique Not Null, --Auto-generated : 'Bike: B-001', 'Tuk-Tuk: TT: 001', 'Small_car: SC-001', 'Large_car: LC-001', 'Van: V-001' 
    reg_number         Varchar(15) Unique Not Null, --'ABC-1234'
    seater             Integer Not Null
);

Create Table rent_tariffs (
    id                  SERIAL Primary Key,
    vehicle_type_id     Integer Not Null Unique References vehicle_types(id),
    daily_rate          decimal(10, 2) Not Null,
    weekly_rate         decimal(10, 2) Not Null,
    monthly_rate        decimal(10, 2) Not Null,
    daily_driver_cost   decimal(10, 2) Not Null
);

Create Table hire_packages (
    id                          SERIAL Primary Key,
    vehicle_type_id             Integer Not Null References vehicle_types(id),
    package_name                Varchar(30) Not Null, --'Airport_drop' | 'Airport_pickup' | '100Km_per_day' | '200Km_per_day'
    base_price                  decimal(10, 2) Not Null,
    max_km                      decimal(10, 2) Not Null Check (max_km > 0),
    max_hours                   decimal(10, 2) Not Null,
    extra_km_rate               decimal(10, 2) Not Null,
    waiting_rate_per_hour       decimal(10, 2) Not Null,
    driver_overnight_rate       decimal(10, 2) Not Null DEFAULT 0,
    vehicle_night_park_rate     decimal(10, 2) Not Null DEFAULT 0,
    UNIQUE (vehicle_type_id, package_name)
);

ALTER TABLE vehicle_data
ADD COLUMN image_url VARCHAR(500),
ADD COLUMN is_active       BOOLEAN NOT NULL DEFAULT true,