/*-----------------------------------
        vehicle types
-----------------------------------*/
Insert Into vehicle_types(code, label, capacity) Values
    ('BIKE', 'Bike', 1),
    ('TUK-TUK', 'Tuk-Tuk', 3),
    ('SMALL_CAR', 'Small Car (5 seater)', 5),
    ('LARGE_CAR', 'Large Car (7 seater)', 7),
    ('VAN', 'Van (10 seater)', 10);

/*-----------------------------------
        Rent tariff
-----------------------------------*/

Insert Into rent_tariffs(vehicle_type_id, daily_rate, weekly_rate, monthly_rate, daily_driver_cost)
Select id, 1000, 7000, 30000, 1500 From vehicle_types Where code = 'BIKE';

Insert Into rent_tariffs(vehicle_type_id, daily_rate, weekly_rate, monthly_rate, daily_driver_cost)
Select id, 1200, 8400, 36000, 1800 From vehicle_types Where code = 'TUK-TUK';

Insert Into rent_tariffs(vehicle_type_id, daily_rate, weekly_rate, monthly_rate, daily_driver_cost)
Select id, 1500, 10500, 45000, 2000 From vehicle_types Where code = 'SMALL_CAR';

Insert Into rent_tariffs(vehicle_type_id, daily_rate, weekly_rate, monthly_rate, daily_driver_cost)
Select id, 1800, 12600, 54000, 2200 From vehicle_types Where code = 'LARGE_CAR';

Insert Into rent_tariffs(vehicle_type_id, daily_rate, weekly_rate, monthly_rate, daily_driver_cost)
Select id, 2000, 14000, 60000, 2400 From vehicle_types Where code = 'VAN';

/*-----------------------------------
        Hire packages
-----------------------------------*/

-- SMALL_CAR
INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_DROP', 3500, 40, 3, 80, 500, 0, 0 FROM vehicle_types WHERE code = 'SMALL_CAR';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_PICKUP', 3800, 40, 3, 80, 500, 0, 0 FROM vehicle_types WHERE code = 'SMALL_CAR';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, '100KM_PER_DAY', 6000, 100, 8, 70, 400, 1500, 1000 FROM vehicle_types WHERE code = 'SMALL_CAR';

-- LARGE_CAR
INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_DROP', 4500, 40, 3, 100, 600, 0, 0 FROM vehicle_types WHERE code = 'LARGE_CAR';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_PICKUP', 4500, 40, 3, 100, 600, 0, 0 FROM vehicle_types WHERE code = 'LARGE_CAR';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, '100KM_PER_DAY', 8000, 100, 8, 90, 500, 2000, 1200 FROM vehicle_types WHERE code = 'LARGE_CAR';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, '200KM_PER_DAY', 14000, 200, 10, 85, 500, 2000, 1200 FROM vehicle_types WHERE code = 'LARGE_CAR';

-- VAN
INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_DROP', 6000, 40, 3, 120, 700, 0, 0 FROM vehicle_types WHERE code = 'VAN';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, 'AIRPORT_PICKUP', 6000, 40, 3, 120, 700, 0, 0 FROM vehicle_types WHERE code = 'VAN';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, '100KM_PER_DAY', 11000, 100, 8, 110, 600, 2500, 1500 FROM vehicle_types WHERE code = 'VAN';

INSERT INTO hire_packages (vehicle_type_id, package_name, base_price, max_km, max_hours, extra_km_rate, waiting_rate_per_hour, driver_overnight_rate, vehicle_night_park_rate)
SELECT id, '200KM_PER_DAY', 19000, 200, 10, 100, 600, 2500, 1500 FROM vehicle_types WHERE code = 'VAN';

