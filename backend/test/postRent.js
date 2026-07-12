(async () => {
  const res = await fetch('http://localhost:4000/api/v1/rent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vehicleTypeCode: 'SMALL_CAR', numOfVehicle: 1, days: 10, withDriver: true, capacity: 4 })
  });
  const text = await res.text();
  console.log('STATUS', res.status);
  console.log(text);
})();
