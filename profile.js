/* =========================================================
   KHUSHI BEAUTY PARLOUR
   CUSTOMER PROFILE DASHBOARD JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CONFIG
    ====================================================== */

    const BASE =
        "http://localhost:8080/api/customers";


    /* =====================================================
       VARIABLES
    ====================================================== */

    let data = null;

    let bookFilter = "ALL";

    let payFilter = "ALL";


    /* =====================================================
       SHORTCUT
    ====================================================== */

    const $ = id =>
        document.getElementById(id);


    /* =====================================================
       ESCAPE HTML
    ====================================================== */

    const esc = value => {

        return String(value ?? "")
            .replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[char]);

    };


    /* =====================================================
       MONEY
    ====================================================== */

    const money = value => {

        return "₹" +
            Number(value || 0)
                .toLocaleString("en-IN", {
                    maximumFractionDigits: 2
                });

    };


    /* =====================================================
       DATE
    ====================================================== */

    const formatDate = value => {

        if (!value) {
            return "—";
        }

        const d = new Date(value);

        if (isNaN(d)) {
            return value;
        }

        return d.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /* =====================================================
       DATE + TIME
    ====================================================== */

    const formatDateTime = (date, time) => {

        const d = formatDate(date);

        if (!time) {
            return d;
        }

        return d + ", " +
            String(time).slice(0, 5);

    };


    /* =====================================================
       DEFAULT PROFILE IMAGE
    ====================================================== */

    const defaultImage =
        "https://placehold.co/500x500/f7e5ec/d7195b?text=Profile";


    const getImage = image => {

        if (image) {
            return image;
        }

        return defaultImage;

    };


    /* =====================================================
       GET CUSTOMER ID
    ====================================================== */

    function getCustomerId() {

        /* URL */

        const params =
            new URLSearchParams(
                window.location.search
            );

        const urlId =
            params.get("customerId");

        if (urlId) {
            return urlId;
        }


        /* LOCAL STORAGE */

        const storageKeys = [
            "loggedInCustomer",
            "customer",
            "customerData",
            "currentCustomer"
        ];


        for (const key of storageKeys) {

            try {

                const customer =
                    JSON.parse(
                        localStorage.getItem(key) ||
                        "null"
                    );

                if (
                    customer?.customerId ||
                    customer?.id
                ) {

                    return (
                        customer.customerId ||
                        customer.id
                    );

                }

            } catch (error) {

                console.warn(
                    "Invalid localStorage data:",
                    key
                );

            }

        }


        return localStorage.getItem(
            "customerId"
        );

    }


    /* =====================================================
       LOAD CUSTOMER PROFILE
    ====================================================== */

    async function loadProfile() {

        const customerId =
            getCustomerId();


        if (!customerId) {

            showError(
                "Customer ID nahi mila. Pehle login karo ya testing ke liye profile.html?customerId=1 open karo."
            );

            return;

        }


        try {

            const response =
                await fetch(
                    `${BASE}/profile/${customerId}`
                );


            if (!response.ok) {

                throw new Error(
                    "HTTP " +
                    response.status
                );

            }


            data =
                await response.json();


            console.log(
                "Customer Profile:",
                data
            );


            renderProfile();


            $("loading")
                .classList
                .add("hide");


            $("app")
                .classList
                .remove("hide");


        } catch (error) {

            console.error(
                "Profile loading error:",
                error
            );


            showError(
                "Profile API se data load nahi ho pa raha. Spring Boot running hai aur /api/customers/profile/" +
                customerId +
                " endpoint check karo. Error: " +
                error.message
            );

        }

    }


    /* =====================================================
       ERROR
    ====================================================== */

    function showError(message) {

        $("loading")
            .classList
            .add("hide");


        $("error")
            .textContent = message;


        $("error")
            .className = "error-box";

    }


    /* =====================================================
       RENDER PROFILE
    ====================================================== */

    function renderProfile() {

        const customer =
            data.customer || {};

        const bookings =
            data.bookings || [];

        const payments =
            data.payments || [];


        /* ---------------------------------------------
           IMAGE
        --------------------------------------------- */

        const storedImage =
            localStorage.getItem(
                `customerProfileImage_${customer.customerId}`
            );


        const profileImage =
            storedImage ||
            getImage(customer.profileImage);


        [
            "topImg",
            "sideImg",
            "profileImg"
        ].forEach(id => {

            if ($(id)) {

                $(id).src =
                    profileImage;

            }

        });


        /* ---------------------------------------------
           NAME
        --------------------------------------------- */

        const customerName =
            customer.fullName ||
            "Customer";


        $("topName")
            .textContent =
            customerName;


        $("sideName")
            .textContent =
            customerName;


        $("profileName")
            .textContent =
            customerName;


        $("welcome")
            .textContent =
            customerName +
            " 👋";


        $("fullProfileName")
            .textContent =
            customerName;


        /* ---------------------------------------------
           STATISTICS
        --------------------------------------------- */

        $("totalBookings")
            .textContent =
            data.totalBookings ??
            bookings.length;


        $("upcomingCount")
            .textContent =
            (data.upcomingAppointments || [])
                .length;


        $("spent")
            .textContent =
            money(data.totalSpent);


        $("since")
            .textContent =
            customer.active === false
                ? "Inactive"
                : "Active";


        /* ---------------------------------------------
           PROFILE FIELDS
        --------------------------------------------- */

        $("pName").value =
            customer.fullName || "";


        $("pEmail").value =
            customer.email || "";


        $("pPhone").value =
            customer.phone || "";


        $("pDob").value =
            formatDate(
                customer.dateOfBirth
            );


        $("pGender").value =
            customer.gender || "";


        $("pAddress").value =
            customer.address || "";


        /* ---------------------------------------------
           LOAD SECTIONS
        --------------------------------------------- */

        renderUpcoming();

        renderActivity();

        renderBookings();

        renderPayments();

    }


    /* =====================================================
       STATUS BADGE
    ====================================================== */

    function statusBadge(status) {

        const value =
            String(
                status || "PENDING"
            ).toUpperCase();


        let className = "status";


        if (value === "PENDING") {

            className += " pending";

        }


        if (
            value.includes("CANCEL")
        ) {

            className += " cancelled";

        }


        return `
            <span class="${className}">
                ${esc(value)}
            </span>
        `;

    }


    /* =====================================================
       BOOKING CARD
    ====================================================== */

    function bookingCard(booking) {

        return `

            <article class="booking">

                <img
                    src="${esc(
                        getImage(
                            booking.serviceImage
                        )
                    )}"
                    alt="${esc(
                        booking.serviceName ||
                        "Beauty Service"
                    )}"
                >


                <div>

                    <div class="booking-top">

                        <h3>
                            ${esc(
                                booking.serviceName ||
                                "Beauty Service"
                            )}
                        </h3>

                        ${statusBadge(
                            booking.status
                        )}

                    </div>


                    <p>
                        📅
                        ${formatDateTime(
                            booking.bookingDate,
                            booking.bookingTime
                        )}
                    </p>


                    <p>
                        👤 Staff:
                        <b>
                            ${esc(
                                booking.staffName ||
                                "Assigned staff"
                            )}
                        </b>
                    </p>


                    <p>
                        📍 Khushi Beauty Parlour
                    </p>


                    <div class="amount">
                        ${money(
                            booking.finalAmount
                        )}
                    </div>


                    <button
                        class="btn"
                        onclick="openBookingDetails(${Number(
                            booking.bookingId
                        )})">

                        View Details →

                    </button>

                </div>

            </article>

        `;

    }


    /* =====================================================
       UPCOMING
    ====================================================== */

    function renderUpcoming() {

        const upcoming =
            data.upcomingAppointments || [];


        const container =
            $("upcoming");


        if (!upcoming.length) {

            container.innerHTML = `
                <div class="empty-state">
                    No upcoming appointment.
                </div>
            `;

            return;

        }


        container.innerHTML =
            bookingCard(
                upcoming[0]
            );

    }


    /* =====================================================
       ACTIVITY
    ====================================================== */

    function renderActivity() {

        const payments =
            data.payments || [];

        const bookings =
            data.bookings || [];


        const activities = [];


        payments
            .slice(-3)
            .forEach(payment => {

                activities.push(
                    `Payment of ${money(
                        payment.amount
                    )} successful · ${formatDate(
                        payment.paymentDate
                    )}`
                );

            });


        bookings
            .slice(-3)
            .forEach(booking => {

                activities.push(
                    `${booking.serviceName || "Beauty service"} appointment ${String(
                        booking.status || ""
                    ).toLowerCase()} · ${formatDate(
                        booking.bookingDate
                    )}`
                );

            });


        const recent =
            activities
                .slice(-5)
                .reverse();


        if (!recent.length) {

            $("activity").innerHTML = `
                <div class="empty-state">
                    No recent activity.
                </div>
            `;

            return;

        }


        $("activity").innerHTML =
            recent
                .map(item => `
                    <p>
                        ${esc(item)}
                    </p>
                `)
                .join("");

    }


    /* =====================================================
       BOOKINGS
    ====================================================== */

    function renderBookings() {

        const allBookings =
            data.bookings || [];


        let filtered =
            allBookings;


        if (bookFilter !== "ALL") {

            filtered =
                allBookings.filter(
                    booking => {

                        const status =
                            String(
                                booking.status ||
                                ""
                            ).toUpperCase();


                        if (
                            bookFilter ===
                            "UPCOMING"
                        ) {

                            return [
                                "PENDING",
                                "CONFIRMED"
                            ].includes(
                                status
                            );

                        }


                        return status ===
                            bookFilter;

                    }
                );

        }


        if (!filtered.length) {

            $("bookingList").innerHTML = `
                <div class="content-card empty-state">
                    No bookings found.
                </div>
            `;

            return;

        }


        $("bookingList").innerHTML =
            filtered
                .map(bookingCard)
                .join("");

    }


    /* =====================================================
       PAYMENTS
    ====================================================== */

    function renderPayments() {

        const allPayments =
            data.payments || [];


        let filtered =
            allPayments;


        if (payFilter !== "ALL") {

            filtered =
                allPayments.filter(
                    payment =>
                        String(
                            payment.paymentStatus ||
                            ""
                        ).toUpperCase() ===
                        payFilter
                );

        }


        if (!filtered.length) {

            $("paymentList").innerHTML = `
                <div class="content-card empty-state">
                    No payments found.
                </div>
            `;

            return;

        }


        $("paymentList").innerHTML =
            filtered
                .map(payment => `

                    <article class="payment">

                        <div class="payicon">
                            ✓
                        </div>


                        <div>

                            <strong>
                                ${esc(
                                    payment.serviceName ||
                                    "Beauty Service"
                                )}
                            </strong>

                            <br>

                            <small>
                                ${formatDate(
                                    payment.paymentDate
                                )}

                                · Booking #

                                ${esc(
                                    payment.bookingId
                                )}
                            </small>

                        </div>


                        <strong>
                            ${money(
                                payment.amount
                            )}
                        </strong>


                        ${statusBadge(
                            payment.paymentStatus
                        )}

                    </article>

                `)
                .join("");

    }


    /* =====================================================
       BOOKING DETAILS
    ====================================================== */

    window.openBookingDetails =
        function (bookingId) {

            const booking =
                (data.bookings || [])
                    .find(
                        item =>
                            Number(
                                item.bookingId
                            ) ===
                            Number(
                                bookingId
                            )
                    );


            if (!booking) {
                return;
            }


            $("bookingDetail")
                .innerHTML = `

                    <div class="detail-top">

                        <img
                            src="${esc(
                                getImage(
                                    booking.serviceImage
                                )
                            )}"
                            alt="Service"
                        >

                        <div>

                            <h2>
                                ${esc(
                                    booking.serviceName ||
                                    "Beauty Service"
                                )}
                            </h2>

                            ${statusBadge(
                                booking.status
                            )}

                            <p>
                                Booking ID:
                                #${esc(
                                    booking.bookingId
                                )}
                            </p>

                        </div>

                    </div>


                    <div class="detail-grid">

                        <div class="detail-item">
                            <small>
                                Date & Time
                            </small>

                            <b>
                                ${formatDateTime(
                                    booking.bookingDate,
                                    booking.bookingTime
                                )}
                            </b>
                        </div>


                        <div class="detail-item">
                            <small>
                                Staff
                            </small>

                            <b>
                                ${esc(
                                    booking.staffName ||
                                    "Assigned staff"
                                )}
                            </b>
                        </div>


                        <div class="detail-item">
                            <small>
                                Service Price
                            </small>

                            <b>
                                ${money(
                                    booking.subtotal
                                )}
                            </b>
                        </div>


                        <div class="detail-item">
                            <small>
                                Discount
                            </small>

                            <b>
                                ${money(
                                    booking.discountAmount
                                )}
                            </b>
                        </div>


                        <div class="detail-item">
                            <small>
                                Total Amount
                            </small>

                            <b>
                                ${money(
                                    booking.finalAmount
                                )}
                            </b>
                        </div>


                        <div class="detail-item">
                            <small>
                                Notes
                            </small>

                            <b>
                                ${esc(
                                    booking.customerNotes ||
                                    "—"
                                )}
                            </b>
                        </div>

                    </div>

                `;


            showPage(
                "bookingDetails"
            );

        };


    /* =====================================================
       PAGE NAVIGATION
    ====================================================== */

    function showPage(page) {

        document
            .querySelectorAll(".page")
            .forEach(section => {

                section.classList.add(
                    "hide"
                );

            });


        const target =
            $(page);


        if (!target) {
            return;
        }


        target.classList.remove(
            "hide"
        );


        document
            .querySelectorAll(
                ".sidebar .nav-item[data-page]"
            )
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.page ===
                    page
                );

            });


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


        /* Mobile sidebar close */

        $("sidebar")
            .classList
            .remove("open");

    }


    /* =====================================================
       NAVIGATION EVENTS
    ====================================================== */

    document
        .querySelectorAll(
            "[data-page]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    showPage(
                        button.dataset.page
                    );

                }
            );

        });


    /* =====================================================
       BOOKING FILTER
    ====================================================== */

    document
        .querySelectorAll(
            "[data-filter]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            "[data-filter]"
                        )
                        .forEach(item =>
                            item.classList.remove(
                                "active"
                            )
                        );


                    button.classList.add(
                        "active"
                    );


                    bookFilter =
                        button.dataset.filter;


                    renderBookings();

                }
            );

        });


    /* =====================================================
       PAYMENT FILTER
    ====================================================== */

    document
        .querySelectorAll(
            "[data-pfilter]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            "[data-pfilter]"
                        )
                        .forEach(item =>
                            item.classList.remove(
                                "active"
                            )
                        );


                    button.classList.add(
                        "active"
                    );


                    payFilter =
                        button.dataset.pfilter;


                    renderPayments();

                }
            );

        });


    /* =====================================================
       PROFILE IMAGE VIEWER
    ====================================================== */

    function openImageViewer() {

        const image =
            $("profileImg").src ||
            $("sideImg").src;


        $("fullProfileImage")
            .src = image;


        $("fullProfileName")
            .textContent =
            $("profileName")
                .textContent ||
            "Customer";


        $("imageViewer")
            .classList
            .remove("hide");

        document.body.style.overflow =
            "hidden";

    }


    function closeImageViewer() {

        $("imageViewer")
            .classList
            .add("hide");

        document.body.style.overflow =
            "";

    }


    $("profileImg")
        .addEventListener(
            "click",
            openImageViewer
        );


    $("sideImg")
        .addEventListener(
            "click",
            openImageViewer
        );


    $("topImg")
        .addEventListener(
            "click",
            openImageViewer
        );


    $("closeImageViewer")
        .addEventListener(
            "click",
            closeImageViewer
        );


    $("imageViewer")
        .addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    $("imageViewer")
                ) {

                    closeImageViewer();

                }

            }
        );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeImageViewer();

            }

        }
    );


    /* =====================================================
       PROFILE IMAGE CHANGE
    ====================================================== */

    function openImagePicker() {

        $("profileImageInput")
            .click();

    }


    $("cameraBtn")
        .addEventListener(
            "click",
            event => {

                event.stopPropagation();

                openImagePicker();

            }
        );


    $("profileCameraBtn")
        .addEventListener(
            "click",
            event => {

                event.stopPropagation();

                openImagePicker();

            }
        );


    /* =====================================================
       IMAGE FILE SELECT
    ====================================================== */

    $("profileImageInput")
        .addEventListener(
            "change",
            event => {

                const file =
                    event.target.files[0];


                if (!file) {
                    return;
                }


                if (
                    !file.type.startsWith(
                        "image/"
                    )
                ) {

                    alert(
                        "Please select an image file."
                    );

                    return;

                }


                /* Limit 5MB */

                if (
                    file.size >
                    5 * 1024 * 1024
                ) {

                    alert(
                        "Profile image 5MB se chhoti honi chahiye."
                    );

                    return;

                }


                const reader =
                    new FileReader();


                reader.onload =
                    function () {

                        const imageData =
                            reader.result;


                        const customerId =
                            getCustomerId();


                        /* Save local preview */

                        localStorage.setItem(
                            `customerProfileImage_${customerId}`,
                            imageData
                        );


                        /* Update images */

                        [
                            "topImg",
                            "sideImg",
                            "profileImg"
                        ].forEach(id => {

                            $(id).src =
                                imageData;

                        });


                        /* Show success */

                        showToast(
                            "Profile picture updated successfully! ❤️"
                        );

                    };


                reader.readAsDataURL(
                    file
                );


                event.target.value = "";

            }
        );


    /* =====================================================
       TOAST
    ====================================================== */

    function showToast(message) {

        const oldToast =
            document.querySelector(
                ".profile-toast"
            );


        if (oldToast) {
            oldToast.remove();
        }


        const toast =
            document.createElement(
                "div"
            );


        toast.className =
            "profile-toast";


        toast.textContent =
            message;


        document.body.appendChild(
            toast
        );


        setTimeout(() => {

            toast.classList.add(
                "show"
            );

        }, 20);


        setTimeout(() => {

            toast.classList.remove(
                "show"
            );


            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 2500);

    }


    /* =====================================================
       EDIT PROFILE
    ====================================================== */

    $("edit")
        .addEventListener(
            "click",
            () => {

                alert(
                    "Edit Profile API next step mein connect karenge. Abhi profile data read-only hai."
                );

            }
        );


    /* =====================================================
       SUPPORT
    ====================================================== */

    $("ticket")
        .addEventListener(
            "click",
            () => {

                alert(
                    "Support Request feature next step mein backend se connect karenge."
                );

            }
        );


    /* =====================================================
       LOGOUT
    ====================================================== */

    $("logout")
        .addEventListener(
            "click",
            () => {

                $("logoutModal")
                    .classList
                    .remove("hide");

            }
        );


    $("cancelLogout")
        .addEventListener(
            "click",
            () => {

                $("logoutModal")
                    .classList
                    .add("hide");

            }
        );


    $("confirmLogout")
        .addEventListener(
            "click",
            () => {

                [
                    "loggedInCustomer",
                    "customer",
                    "customerData",
                    "currentCustomer",
                    "customerId"
                ].forEach(
                    key =>
                        localStorage.removeItem(
                            key
                        )
                );


                window.location.href =
                    "index.html";

            }
        );


    /* =====================================================
       MOBILE SIDEBAR
    ====================================================== */

    $("mobileMenuBtn")
        .addEventListener(
            "click",
            () => {

                $("sidebar")
                    .classList
                    .toggle("open");

            }
        );


    /* =====================================================
       TOP PROFILE CLICK
    ====================================================== */

    $("topAvatarWrapper")
        .addEventListener(
            "click",
            () => {

                showPage(
                    "profile"
                );

            }
        );


    /* =====================================================
       START
    ====================================================== */

    loadProfile();

});