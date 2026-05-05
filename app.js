/* ============================================
   FOOD REPLACEMENT CALCULATOR - APP LOGIC
   ============================================ */

// ── Nutritional Database (per 100g) ──
const calorieData = {
    protein: {
        "صدر دجاج (مطبوخ، بدون جلد)": { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
        "فخذ دجاج (مطبوخ، بدون جلد)": { calories: 209, protein: 26, carbs: 0, fats: 10.9 },
        "جناح دجاج (مطبوخ، بدون جلد)": { calories: 203, protein: 27, carbs: 0, fats: 12 },
        "كبد دجاج (مطبوخ)": { calories: 165, protein: 24, carbs: 0.8, fats: 6.5 },
        "صدر ديك رومي": { calories: 120, protein: 25, carbs: 0, fats: 1 },
        "بيض": { calories: 155, protein: 13, carbs: 1.1, fats: 11 },
        "بياض بيض": { calories: 52, protein: 11, carbs: 0.7, fats: 0.2 },
        "لحم بقري (مفروم، مطبوخ)": { calories: 250, protein: 26, carbs: 0, fats: 15 },
        "جمبري (مطبوخ)": { calories: 99, protein: 24, carbs: 0.2, fats: 0.3 },
        "سلمون (مطبوخ)": { calories: 206, protein: 22, carbs: 0, fats: 13 },
        "تونة (مطبوخ)": { calories: 132, protein: 29, carbs: 0, fats: 1 },
        "ماكريل (مطبوخ)": { calories: 305, protein: 21, carbs: 0, fats: 25 },
        "سردين (مطبوخ)": { calories: 208, protein: 25, carbs: 0, fats: 11 },
        "بلطي (مطبوخ)": { calories: 96, protein: 20, carbs: 0, fats: 1.7 },
        "كابوريا (مطبوخ)": { calories: 87, protein: 18, carbs: 0, fats: 1 },
        "كبد بقري (مطبوخ)": { calories: 175, protein: 26, carbs: 3.9, fats: 5 },
        "جبنة قريش": { calories: 98, protein: 11, carbs: 3.4, fats: 4.3 },
        "لحم أرنب (مطبوخ)": { calories: 173, protein: 28, carbs: 0, fats: 6 },
        "سمك بوري": { calories: 150, protein: 24, carbs: 0, fats: 5 },
    },
    Legumes: {
        "عدس (مطبوخ)": { calories: 116, protein: 9, carbs: 20, fats: 0.4 },
        "حمص (مطبوخ)": { calories: 164, protein: 9, carbs: 27, fats: 2.6 },
        "فاصوليا حمراء (مطبوخ)": { calories: 127, protein: 8, carbs: 22, fats: 0.5 },
        "فاصوليا ليما (مطبوخ)": { calories: 113, protein: 7, carbs: 20, fats: 0.4 },
        "فول الصويا (مطبوخ)": { calories: 173, protein: 17, carbs: 9, fats: 9 },
        "بازلاء (مطبوخ)": { calories: 81, protein: 5, carbs: 14, fats: 0.4 },
        "فاصوليا بنية": { calories: 127, protein: 8, carbs: 22, fats: 0.5 },
        "ترمس": { calories: 120, protein: 12, carbs: 10, fats: 2 },
    },
    carbohydrates: {
        "شوفان": { calories: 371, protein: 13, carbs: 66, fats: 7 },
        "أرز أبيض (مطبوخ)": { calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
        "مكرونة (مطبوخ)": { calories: 124, protein: 5, carbs: 25, fats: 0.9 },
        "كينوا (مطبوخ)": { calories: 120, protein: 4, carbs: 21, fats: 1.9 },
        "بطاطا حلوة (مطبوخ)": { calories: 90, protein: 2, carbs: 21, fats: 0.2 },
        "بطاطس (مسلوق)": { calories: 87, protein: 2, carbs: 20, fats: 0.1 },
        "فشار": { calories: 387, protein: 13, carbs: 78, fats: 4 },
        "كورن فليكس": { calories: 357, protein: 7, carbs: 84, fats: 0.4 },
        "كشري": { calories: 169, protein: 5, carbs: 30, fats: 2 },
        "قلقاس (مطبوخ)": { calories: 142, protein: 1, carbs: 34, fats: 0.1 },
        "ذرة مشوية": { calories: 150, protein: 5, carbs: 32, fats: 2 },
        "توست أسمر": { calories: 282, protein: 9, carbs: 49, fats: 3 },
        "توست أبيض": { calories: 263, protein: 8, carbs: 49, fats: 2 },
        "خبز تورتيلا": { calories: 345, protein: 9, carbs: 56, fats: 8 },
        "خبز بلدي": { calories: 282, protein: 9, carbs: 49, fats: 3 },
        "خبز شامي": { calories: 266, protein: 8, carbs: 49, fats: 2 },
        "كيكة الأرز": { calories: 384, protein: 8, carbs: 80, fats: 2 },
        "عسل": { calories: 304, protein: 0.3, carbs: 82, fats: 0 },
    },
    fats: {
        "زبدة": { calories: 717, protein: 0.9, carbs: 0.1, fats: 81 },
        "زيت زيتون": { calories: 884, protein: 0, carbs: 0, fats: 100 },
        "أفوكادو": { calories: 160, protein: 2, carbs: 9, fats: 15 },
        "لوز": { calories: 579, protein: 21, carbs: 22, fats: 50 },
        "بندق": { calories: 628, protein: 15, carbs: 17, fats: 61 },
        "كاجو": { calories: 553, protein: 18, carbs: 30, fats: 44 },
        "فستق": { calories: 562, protein: 20, carbs: 28, fats: 45 },
        "فول سوداني": { calories: 588, protein: 25, carbs: 16, fats: 50 },
        "بذور شيا": { calories: 486, protein: 16, carbs: 42, fats: 31 },
        "زبدة الفول السوداني": { calories: 588, protein: 25, carbs: 20, fats: 50 },
        "زبدة اللوز": { calories: 614, protein: 21, carbs: 19, fats: 56 },
        "جوز البقان": { calories: 691, protein: 9, carbs: 14, fats: 72 },
    },
    vegetables: {
        "جزر": { calories: 41, protein: 0.9, carbs: 10, fats: 0.2 },
        "بروكلي (نيء)": { calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4 },
        "سبانخ (نيء)": { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4 },
        "فلفل رومي (نيء)": { calories: 31, protein: 1, carbs: 6, fats: 0.3 },
        "طماطم (نيء)": { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
        "خيار (نيء)": { calories: 16, protein: 0.7, carbs: 3.6, fats: 0.1 },
        "فاصوليا خضراء (نيء)": { calories: 31, protein: 1.8, carbs: 7, fats: 0.1 },
        "بطاطس (نيء)": { calories: 77, protein: 2, carbs: 17, fats: 0.1 },
        "بطاطا حلوة (نيء)": { calories: 86, protein: 1.6, carbs: 20, fats: 0.1 },
        "بصل (نيء)": { calories: 40, protein: 1.1, carbs: 9, fats: 0.1 },
        "مشروم (نيء)": { calories: 22, protein: 3.1, carbs: 3.3, fats: 0.3 },
        "باذنجان (نيء)": { calories: 25, protein: 1, carbs: 6, fats: 0.2 },
        "قرع (نيء)": { calories: 26, protein: 1, carbs: 6, fats: 0.1 },
        "كرفس (نيء)": { calories: 16, protein: 0.7, carbs: 3, fats: 0.2 },
    },
    fruits: {
        "تفاح": { calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
        "برتقال": { calories: 47, protein: 0.9, carbs: 12, fats: 0.1 },
        "موز": { calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
        "عنب": { calories: 69, protein: 0.7, carbs: 18, fats: 0.2 },
        "فراولة": { calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3 },
        "توت أزرق": { calories: 57, protein: 0.7, carbs: 14, fats: 0.3 },
        "أناناس": { calories: 50, protein: 0.5, carbs: 13, fats: 0.1 },
        "مانجو": { calories: 60, protein: 0.8, carbs: 15, fats: 0.4 },
        "خوخ": { calories: 39, protein: 0.9, carbs: 10, fats: 0.3 },
        "كمثرى": { calories: 39, protein: 0.4, carbs: 10, fats: 0.1 },
        "بطيخ": { calories: 30, protein: 0.6, carbs: 7.6, fats: 0.2 },
        "كيوي": { calories: 61, protein: 1.1, carbs: 15, fats: 0.5 },
        "كرز": { calories: 50, protein: 1, carbs: 12, fats: 0.3 },
        "أفوكادو": { calories: 160, protein: 2, carbs: 9, fats: 15 },
        "رمان": { calories: 83, protein: 1.7, carbs: 19, fats: 1.2 },
        "توت العليق": { calories: 52, protein: 1.2, carbs: 12, fats: 0.7 },
        "توت أسود": { calories: 43, protein: 1.4, carbs: 10, fats: 0.5 },
        "شمام": { calories: 34, protein: 0.8, carbs: 8, fats: 0.2 },
        "تين": { calories: 74, protein: 0.8, carbs: 19, fats: 0.3 },
        "بلح": { calories: 282, protein: 2.5, carbs: 75, fats: 0.4 },
        "جوافة": { calories: 68, protein: 2.6, carbs: 14, fats: 1 },
        "فاكهة العاطفة": { calories: 97, protein: 2.2, carbs: 23, fats: 0.7 },
        "نكتارين": { calories: 44, protein: 1.1, carbs: 11, fats: 0.3 },
        "يوسفي": { calories: 53, protein: 0.8, carbs: 13, fats: 0.3 },
        "جوز الهند (طازج)": { calories: 354, protein: 3.3, carbs: 15, fats: 33 },
        "ليتشي": { calories: 66, protein: 0.8, carbs: 17, fats: 0.4 },
    },
    milks: {
        "حليب كامل الدسم": { calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3 },
        "حليب خالي الدسم": { calories: 34, protein: 3.4, carbs: 5, fats: 0.1 },
        "حليب اللوز (غير محلى)": { calories: 13, protein: 0.5, carbs: 0.6, fats: 1.1 },
        "حليب الصويا (غير محلى)": { calories: 33, protein: 3.3, carbs: 1.7, fats: 1.8 },
        "حليب الشوفان (غير محلى)": { calories: 40, protein: 1, carbs: 7, fats: 1.5 },
        "حليب الأرز (غير محلى)": { calories: 47, protein: 0.3, carbs: 9, fats: 1 },
        "حليب جوز الهند (غير محلى، من الكرتون)": { calories: 13, protein: 0.2, carbs: 0.6, fats: 1.2 },
        "حليب الماعز": { calories: 69, protein: 3.6, carbs: 4.5, fats: 4.1 },
        "حليب الجاموس": { calories: 97, protein: 3.7, carbs: 5.2, fats: 6.9 },
        "حليب خالي من اللاكتوز": { calories: 65, protein: 3.3, carbs: 4.8, fats: 3.6 },
        "زبادي يوناني": { calories: 90, protein: 10, carbs: 3.6, fats: 5 },
        "جبنة رومي": { calories: 313, protein: 20, carbs: 1.5, fats: 25 },
        "جبنة قريش": { calories: 98, protein: 11, carbs: 3.4, fats: 4.3 },
        "جبنة شيدر قليلة الدسم": { calories: 174, protein: 24, carbs: 1.3, fats: 7 },
    },
    ramadan_sweets: {
        "بلح الشام": { calories: 303, protein: 6, carbs: 50, fats: 9 },
        "كنافة بالقشطة": { calories: 422, protein: 6, carbs: 50, fats: 22 },
        "كنافة بالنوتيلا": { calories: 574, protein: 7, carbs: 70, fats: 30 },
        "بسبوسة": { calories: 576, protein: 6, carbs: 75, fats: 28 },
        "بسبوسة بالمكسرات": { calories: 720, protein: 9, carbs: 81, fats: 40 },
        "زلابية (لقمة القاضي)": { calories: 430, protein: 4, carbs: 45, fats: 26 },
    },
    ramadan_drinks: {
        "قمر الدين (100 مل)": { calories: 120, protein: 1, carbs: 30, fats: 0 },
        "خروب (100 مل)": { calories: 80, protein: 1, carbs: 20, fats: 0.5 },
        "كركديه (غير محلى، 100 مل)": { calories: 40, protein: 0.5, carbs: 10, fats: 0 },
        "سوبيا (100 مل)": { calories: 135, protein: 2, carbs: 25, fats: 4 },
        "تمر هندي (100 مل)": { calories: 100, protein: 0.5, carbs: 25, fats: 0.2 },
        "عرق سوس (100 مل)": { calories: 90, protein: 0.5, carbs: 22, fats: 0 },
    }
};

// ── State ──
let currentCategory = 'protein';

// ── DOM References ──
const foodSelect = document.getElementById('food-type');
const altSelect = document.getElementById('alternative-food');
const amountInput = document.getElementById('amount');
const calculateBtn = document.getElementById('calculate-btn');
const resultSection = document.getElementById('result');
const swapBtn = document.getElementById('swap-btn');

// ── Populate Dropdowns ──
function populateOptions() {
    foodSelect.innerHTML = '';
    altSelect.innerHTML = '';

    const foods = calorieData[currentCategory];
    for (const key of Object.keys(foods)) {
        const opt1 = document.createElement('option');
        opt1.value = key;
        opt1.textContent = key;
        foodSelect.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = key;
        opt2.textContent = key;
        altSelect.appendChild(opt2);
    }

    // Default alt to second option if available
    if (altSelect.options.length > 1) {
        altSelect.selectedIndex = 1;
    }
}

// ── Category Tab Switching ──
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCategory = btn.getAttribute('data-type');
        populateOptions();
    });
});

// ── Swap Button ──
swapBtn.addEventListener('click', () => {
    const tempVal = foodSelect.value;
    foodSelect.value = altSelect.value;
    altSelect.value = tempVal;
});

// ── Toast Notification ──
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ── Animate Counter ──
const activeAnimations = new WeakMap();

function animateCounter(element, targetValue, duration = 600) {
    // Cancel any previous animation on this element
    if (activeAnimations.has(element)) {
        cancelAnimationFrame(activeAnimations.get(element));
    }

    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = targetValue * eased;

        element.textContent = current.toFixed(1);

        if (progress < 1) {
            const frameId = requestAnimationFrame(update);
            activeAnimations.set(element, frameId);
        } else {
            element.textContent = targetValue.toFixed(1);
            activeAnimations.delete(element);
        }
    }

    const frameId = requestAnimationFrame(update);
    activeAnimations.set(element, frameId);
}

// ── Calculate ──
calculateBtn.addEventListener('click', () => {
    const foodType = foodSelect.value;
    const amount = parseFloat(amountInput.value);
    const alternativeFood = altSelect.value;

    if (!amount || amount <= 0) {
        showToast('⚠️ من فضلك أدخل كمية صحيحة');
        amountInput.focus();
        return;
    }

    if (foodType === alternativeFood) {
        showToast('⚠️ اختر طعام بديل مختلف');
        return;
    }

    const foodData = calorieData[currentCategory][foodType];
    const altData = calorieData[currentCategory][alternativeFood];

    // Calculate totals for original
    const totalCalories = (foodData.calories * amount) / 100;
    const origProtein = (foodData.protein * amount) / 100;
    const origCarbs = (foodData.carbs * amount) / 100;
    const origFats = (foodData.fats * amount) / 100;

    // Calculate alternative amount (same calories)
    const altAmount = totalCalories / (altData.calories / 100);
    const altProtein = (altData.protein * altAmount) / 100;
    const altCarbs = (altData.carbs * altAmount) / 100;
    const altFats = (altData.fats * altAmount) / 100;

    // Show result section
    resultSection.classList.remove('hidden');

    // Scroll to results
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    // ── Update Original Card ──
    document.getElementById('original-name').textContent = foodType;
    document.getElementById('original-amount').textContent = `${amount}`;
    animateCounter(document.getElementById('original-calories'), totalCalories);

    animateCounter(document.getElementById('original-protein'), origProtein);
    animateCounter(document.getElementById('original-carbs'), origCarbs);
    animateCounter(document.getElementById('original-fats'), origFats);

    // ── Update Alternative Card ──
    document.getElementById('alt-name').textContent = alternativeFood;
    document.getElementById('alt-amount').textContent = `${altAmount.toFixed(1)}`;
    animateCounter(document.getElementById('alt-calories'), totalCalories);

    animateCounter(document.getElementById('alt-protein'), altProtein);
    animateCounter(document.getElementById('alt-carbs'), altCarbs);
    animateCounter(document.getElementById('alt-fats'), altFats);

    // ── Animate Macro Bars ──
    const maxMacro = Math.max(origProtein, origCarbs, origFats, altProtein, altCarbs, altFats, 1);

    setTimeout(() => {
        // Original bars
        document.getElementById('original-protein-bar').style.width = `${(origProtein / maxMacro) * 100}%`;
        document.getElementById('original-carbs-bar').style.width = `${(origCarbs / maxMacro) * 100}%`;
        document.getElementById('original-fats-bar').style.width = `${(origFats / maxMacro) * 100}%`;

        // Alt bars
        document.getElementById('alt-protein-bar').style.width = `${(altProtein / maxMacro) * 100}%`;
        document.getElementById('alt-carbs-bar').style.width = `${(altCarbs / maxMacro) * 100}%`;
        document.getElementById('alt-fats-bar').style.width = `${(altFats / maxMacro) * 100}%`;

        // Comparison bars
        document.getElementById('comp-protein-orig').style.width = `${(origProtein / maxMacro) * 100}%`;
        document.getElementById('comp-protein-alt').style.width = `${(altProtein / maxMacro) * 100}%`;
        document.getElementById('comp-carbs-orig').style.width = `${(origCarbs / maxMacro) * 100}%`;
        document.getElementById('comp-carbs-alt').style.width = `${(altCarbs / maxMacro) * 100}%`;
        document.getElementById('comp-fats-orig').style.width = `${(origFats / maxMacro) * 100}%`;
        document.getElementById('comp-fats-alt').style.width = `${(altFats / maxMacro) * 100}%`;
    }, 150);

    // Comparison values
    document.getElementById('comp-val-protein-orig').textContent = `${origProtein.toFixed(1)}ج`;
    document.getElementById('comp-val-protein-alt').textContent = `${altProtein.toFixed(1)}ج`;
    document.getElementById('comp-val-carbs-orig').textContent = `${origCarbs.toFixed(1)}ج`;
    document.getElementById('comp-val-carbs-alt').textContent = `${altCarbs.toFixed(1)}ج`;
    document.getElementById('comp-val-fats-orig').textContent = `${origFats.toFixed(1)}ج`;
    document.getElementById('comp-val-fats-alt').textContent = `${altFats.toFixed(1)}ج`;
});

// ── Enter key triggers calculate ──
amountInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        calculateBtn.click();
    }
});

// ── Initialize ──
populateOptions();
