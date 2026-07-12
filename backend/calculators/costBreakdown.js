class CostBreakdown {
    constructor() {
        this.items = []; 
        this.total = 0;
    }

    add(description, amount) {
        const rounded = Math.round(amount * 100) / 100;
        if(rounded) {
            this.items.push({ description, amount: rounded });
        }
        this.total = Math.round((this.total + amount) * 100) /100;
    }
}

export default CostBreakdown;