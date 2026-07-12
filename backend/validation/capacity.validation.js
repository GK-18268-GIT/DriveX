
class CapacityExceedError extends Error {
    constructor(message) {
        super(message);
        this.name = "CapacityExceedError";
        this.statusCode = 400;
    }
}

function validateCapacity(vehicleType, capacity, numOfVehicle = 1) {
    const totalCapacity = vehicleType.capacity * numOfVehicle;

    if(capacity > totalCapacity) {
        throw new CapacityExceedError(
            `Passenger size of ${capacity} does not fit in ${numOfVehicle} x ${vehicleType.label}`+
            ` capacity ${vehicleType.capacity} > total ${totalCapacity}. Choose larger vehicle or more vehicle`
        );
    }

}

export default { CapacityExceedError, validateCapacity }