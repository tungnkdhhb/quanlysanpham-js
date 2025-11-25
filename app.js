// app.js - ES5

// Mảng lưu trữ sản phẩm (mỗi sản phẩm là object)
var products = [];

// DOM references
var productForm = document.getElementById('productForm');
var nameInput = document.getElementById('name');
var priceInput = document.getElementById('price');
var qtyInput = document.getElementById('qty');
var productTbody = document.getElementById('productTbody');
var msgEl = document.getElementById('msg');

// Hàm tạo sản phẩm (factory function)
function createProduct(name, price, qty) {
    return {
        id: generateId(),
        name: name,
        price: Number(price),
        qty: Number(qty)
    };
}

// Hàm sinh id đơn giản
function generateId() {
    return 'p' + (new Date().getTime()) + Math.floor(Math.random() * 1000);
}

// Hàm kiểm tra dữ liệu hợp lệ
function validateProduct(name, price, qty) {
    if (!name || name.trim() === '') {
        showMessage('Vui lòng nhập tên sản phẩm.');
        return false;
    }
    if (isNaN(price) || price === '' || Number(price) < 0) {
        showMessage('Giá phải là số >= 0.');
        return false;
    }
    if (isNaN(qty) || qty === '' || Number(qty) < 0) {
        showMessage('Số lượng phải là số >= 0.');
        return false;
    }
    return true;
}

// Hiển thị thông báo lỗi / thành công
function showMessage(text) {
    msgEl.textContent = text;
    // Xóa sau 3s
    setTimeout(function () {
        msgEl.textContent = '';
    }, 3000);
}

// Hàm thêm sản phẩm vào mảng và cập nhật UI
function addProduct(name, price, qty) {
    // validate
    if (!validateProduct(name, price, qty)) {
        return;
    }

    // tạo object product và push vào mảng
    var p = createProduct(name.trim(), price, qty);
    products.push(p);

    // render lại danh sách
    renderProducts();

    // clear form
    productForm.reset();
    showMessage('Thêm sản phẩm thành công.');
}

// Hàm render danh sách sản phẩm ra table
function renderProducts() {
    // xoá nội dung cũ
    productTbody.innerHTML = '';

    if (products.length === 0) {
        var trEmpty = document.createElement('tr');
        var tdEmpty = document.createElement('td');
        tdEmpty.setAttribute('colspan', '4');
        tdEmpty.textContent = 'Chưa có sản phẩm nào.';
        trEmpty.appendChild(tdEmpty);
        productTbody.appendChild(trEmpty);
        return;
    }

    // duyệt mảng và tạo dòng cho mỗi sản phẩm
    for (var i = 0; i < products.length; i++) {
        var prod = products[i];
        var tr = document.createElement('tr');

        var tdIndex = document.createElement('td');
        tdIndex.textContent = (i + 1);

        var tdName = document.createElement('td');
        tdName.textContent = prod.name;

        var tdPrice = document.createElement('td');
        tdPrice.textContent = formatNumber(prod.price);

        var tdQty = document.createElement('td');
        tdQty.textContent = prod.qty;

        tr.appendChild(tdIndex);
        tr.appendChild(tdName);
        tr.appendChild(tdPrice);
        tr.appendChild(tdQty);

        productTbody.appendChild(tr);
    }
}

// Hàm format số (ví dụ: 15000 -> "15,000")
function formatNumber(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Bắt sự kiện submit form (ES5)
productForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = nameInput.value;
    var price = priceInput.value;
    var qty = qtyInput.value;
    addProduct(name, price, qty);
});

// Render ban đầu (danh sách rỗng)
renderProducts();