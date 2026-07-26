Create Table booking (
    id                  SERIAL PRIMARY KEY,
    booking_type        VARCHAR(20) NOT NULL,   -- 'RENT' | 'DAY_TOUR' | 'LONG_TOUR'
    vehicle_type_id     INTEGER NOT NULL REFERENCES vehicle_types(id),
    party_size          INTEGER NOT NULL,
    request_payload     JSONB NOT NULL,          -- the raw request, for traceability
    breakdown           JSONB NOT NULL,          -- itemized cost lines
    total               decimal(10, 2) Not Null,
    created_at          TIMESTAMP NOT NULL DEFAULT NOW()
);

ALTER TABLE booking
    ADD COLUMN payment_method VARCHAR(10) DEFAULT 'CASH',
    ADD COLUMN payment_status VARCHAR(10) NOT NULL DEFAULT 'PENDING',
    ADD COLUMN paid_at TIMESTAMP
