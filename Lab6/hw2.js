function saveProfile() {
    let profile = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        avatar: document.getElementById("avatar").value
    };

    localStorage.setItem("profile", JSON.stringify(profile));
    showProfile(profile);
}

// Hiển thị hồ sơ
function showProfile(profile) {
    document.getElementById("showName").innerText = profile.name;
    document.getElementById("showEmail").innerText = profile.email;
    document.getElementById("showPhone").innerText = profile.phone;
    document.getElementById("showAddress").innerText = profile.address;
    document.getElementById("showAvatar").src = profile.avatar;
}

// Khi mở lại web
window.onload = function () {
    let data = localStorage.getItem("profile");
    if (data) {
        let profile = JSON.parse(data);

        // đổ vào form
        document.getElementById("name").value = profile.name;
        document.getElementById("email").value = profile.email;
        document.getElementById("phone").value = profile.phone;
        document.getElementById("address").value = profile.address;
        document.getElementById("avatar").value = profile.avatar;

        showProfile(profile);
    }
};
