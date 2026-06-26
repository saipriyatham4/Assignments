let customerName: string = "John Doe";
let creditScore: number = 720;
let income: number = 55000.0;
let Employed: boolean = true;
let IncomeRatio: number = 35.0;

if (creditScore > 750) {
    console.log(`${customerName} is eligible for the loan.`);
}
else if (creditScore >= 650 && creditScore <= 750) {
    if (income >= 50000) {
        if (Employed) {
            if (IncomeRatio < 40) {
                console.log(`${customerName} is eligible for the loan.`);
            }
            else {
                console.log(`${customerName} is not eligible due to high DTI ratio.`);
            }
        }
        else {
            console.log(`${customerName} is not eligible because customer is unemployed.`);
        }
    }
    else {
        console.log(`${customerName} is not eligible due to low income.`);
    }
}
else {
    console.log(`${customerName} is not eligible due to low credit score.`);
}

