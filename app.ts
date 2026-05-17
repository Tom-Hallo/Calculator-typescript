function toNumber(value: number | string): number | null {
  if (typeof value === 'number') {
    return value
  }
  
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') return null;
    
    const num = Number(trimmed);
    return isNaN(num) ? null : num
  }
  
  return null;
}

// Phép cộng
function add(a: number | string , b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  
  if (numA === null || numB === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  return numA + numB;
}

// Phép trừ
function subtract(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  
  if (numA === null || numB === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  return numA - numB;
}

// Phép nhân
function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  
  if (numA === null || numB === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  return numA * numB;
}

// Phép chia
function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  
  if (numA === null || numB === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  if (numB === 0) {
    return "Lỗi: Không thể chia cho 0";
  }
  
  return numA / numB;
}

// Lũy thừa
function power(base: number | string, exponent: number | string): number | string {
    const numA = toNumber(base)
    const numB = toNumber(exponent)
    if (numA === null || numB === null) {
        return "Lỗi: Dữ liệu không hợp lệ";
    }

    return Math.pow(numA, numB);
}

// Căn bậc n
function sqrt(base: number | string, root: number | string): number | string {

    const base1 = toNumber(base)
    const root1 = toNumber(root)
  if (base1 === null || root1 === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  if (root1 === 0) {
    return "Lỗi: Bậc căn không thể bằng 0";
  }
  
  if (base1 < 0 && root1 % 2 === 0) {
    return "Lỗi: Không thể tính căn bậc chẵn của số âm";
  }
  
  //x = x^(1/n)
  if (base1 < 0) {
    return -Math.pow(-base1, 1 / root1);
  }
  
  return Math.pow(base1, 1 / root1);
}

// Giai thừa
function factorial(n: number | string): number | string {
    const n1 = toNumber(n)
  if (n1 === null) {
    return "Lỗi: Dữ liệu không hợp lệ";
  }
  
  if (n1 < 0) {
    return "Lỗi: Không thể tính giai thừa của số âm";
  }
  
  if (!Number.isInteger(n1)) {
    return "Lỗi: Giai thừa chỉ áp dụng cho số nguyên";
  }
  
  if (n1 > 170) {
    return "Lỗi: Số lớn quá thằng này!! <170 thôi";
  }
  
  let result = 1;
  for (let i = 2; i <= n1; i++) {
    result *= i;
  }
  
  return result;
}

// ===== XỬ LÝ GIAO DIỆN =====

document.addEventListener('DOMContentLoaded', () => {
    const input1 = document.getElementById('input1') as HTMLInputElement
    const input2 = document.getElementById('input2') as HTMLInputElement
    const result = document.getElementById(`result`) as HTMLDivElement
    
    // Hàm hiển thị kết quả
    function displayResult(value: number | string) {
        if (typeof value === 'string') {
            result.style.color = '#ef4444';
            result.textContent = value;
        } else {
            result.style.color = '#10b981';
            result.textContent = `Kết quả: ${value}`;
        }
    }

    // Xử lý các phép toán
    document.getElementById('btn-add')?.addEventListener('click', () => {
        displayResult(add(input1.value, input2.value));
    });

    document.getElementById('btn-subtract')?.addEventListener('click', () => {
        displayResult(subtract(input1.value, input2.value));
    });

    document.getElementById('btn-multiply')?.addEventListener('click', () => {
        displayResult(multiply(input1.value, input2.value));
    });

    document.getElementById('btn-divide')?.addEventListener('click', () => {
        displayResult(divide(input1.value, input2.value));
    });

    document.getElementById(`btn-power`)?.addEventListener('click', () => {
        displayResult(power(input1.value, input2.value));
    })

    document.getElementById('btn-sqrt')?.addEventListener('click', () => {
        displayResult(sqrt(input1.value, input2.value));
    });

    document.getElementById('btn-factorial')?.addEventListener('click', () => {
        displayResult(factorial(input1.value));
    });
});