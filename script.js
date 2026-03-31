function calculateAge() {
    const birthdateInput = document.getElementById('birthdate').value;
    const resultArea = document.getElementById('result');
    const dogAgeEl = document.getElementById('dog-age');
    const humanAgeEl = document.getElementById('human-age');

    if (!birthdateInput) {
        alert("請先選擇狗狗的生日喔！");
        return;
    }

    const birthDate = new Date(birthdateInput);
    const today = new Date();

    // 1. 計算狗狗實際歲數 (以年計算，含小數點一位)
    let ageInYears = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    // 修正未過生日的情況
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        ageInYears--;
    }

    // 計算總月份來獲取更精確的實際年齡
    const totalMonths = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
    const exactAge = (totalMonths / 12).toFixed(1);

    if (exactAge < 0) {
        alert("生日不能在未來喔！");
        return;
    }

    // 2. 換算人類年齡 (通用公式)
    let humanAge = 0;
    if (exactAge <= 1) {
        humanAge = exactAge * 15; // 第一年相當於15歲
    } else if (exactAge <= 2) {
        humanAge = 15 + (exactAge - 1) * 9; // 第二年增加9歲 (到24歲)
    } else {
        humanAge = 24 + (exactAge - 2) * 4; // 之後每年增加約4歲
    }

    // 顯示結果
    dogAgeEl.innerText = `${exactAge} 歲`;
    humanAgeEl.innerText = `約 ${Math.round(humanAge)} 歲`;
    
    resultArea.style.display = 'block';
}