/* =========================================
   KHUSHI BEAUTY PARLOUR
   LOGIN / SIGNUP MODAL
   CUSTOMER AUTHENTICATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =========================================
       ELEMENTS
    ========================================= */

    const overlay =
        document.getElementById("authModalOverlay");

    const loginForm =
        document.getElementById("loginForm");

    const signupForm =
        document.getElementById("signupForm");

    const authTitle =
        document.getElementById("authTitle");

    const authSubtitle =
        document.getElementById("authSubtitle");

    const closeButton =
        document.getElementById("authCloseBtn");

    const openLoginButton =
        document.getElementById("openLoginBtn");

    const openSignupButton =
        document.getElementById("openSignupBtn");

    const switchToLogin =
        document.getElementById("switchToLogin");

    const switchToSignup =
        document.getElementById("switchToSignup");


    /* =========================================
       CUSTOMER NAVBAR ELEMENTS
    ========================================= */

    const customerAccount =
        document.getElementById("customerAccount");

    const customerProfileButton =
        document.getElementById("customerProfileBtn");

    const customerNameNav =
        document.getElementById("customerNameNav");

    const customerDropdown =
        document.getElementById("customerDropdown");

    const openCustomerProfileButton =
        document.getElementById(
            "openCustomerProfileBtn"
        );

    const logoutButton =
        document.getElementById("logoutBtn");


    /* =========================================
       OPEN SIGNUP
    ========================================= */

    function openSignup() {

        if (
            !overlay ||
            !signupForm ||
            !loginForm
        ) {
            return;
        }

        overlay.classList.add("active");

        signupForm.classList.remove(
            "auth-form-hidden"
        );

        loginForm.classList.add(
            "auth-form-hidden"
        );


        if (authTitle) {

            authTitle.textContent =
                "Create Your Account";

        }


        if (authSubtitle) {

            authSubtitle.textContent =
                "Join Khushi Beauty Parlour and book your beauty experience.";

        }


        document.body.style.overflow =
            "hidden";
    }


    /* =========================================
       OPEN LOGIN
    ========================================= */

    function openLogin() {

        if (
            !overlay ||
            !loginForm ||
            !signupForm
        ) {
            return;
        }

        overlay.classList.add("active");

        loginForm.classList.remove(
            "auth-form-hidden"
        );

        signupForm.classList.add(
            "auth-form-hidden"
        );


        if (authTitle) {

            authTitle.textContent =
                "Welcome Back";

        }


        if (authSubtitle) {

            authSubtitle.textContent =
                "Login to manage your appointments and profile.";

        }


        document.body.style.overflow =
            "hidden";
    }


    /* =========================================
       CLOSE MODAL
    ========================================= */

    function closeModal() {

        if (!overlay) {
            return;
        }

        overlay.classList.remove(
            "active"
        );

        document.body.style.overflow =
            "auto";
    }


    /* =========================================
       SHOW LOGGED-IN CUSTOMER
    ========================================= */

    function showLoggedInCustomer(customer) {

        if (!customer) {
            return;
        }


        /* -----------------------------------------
           HIDE LOGIN
        ----------------------------------------- */

        if (openLoginButton) {

            openLoginButton.style.display =
                "none";

        }


        /* -----------------------------------------
           HIDE SIGNUP
        ----------------------------------------- */

        if (openSignupButton) {

            openSignupButton.style.display =
                "none";

        }


        /* -----------------------------------------
           SHOW CUSTOMER ACCOUNT
        ----------------------------------------- */

        if (customerAccount) {

            customerAccount.style.display =
                "inline-block";

        }


        /* -----------------------------------------
           SHOW CUSTOMER NAME
        ----------------------------------------- */

        if (customerNameNav) {

            customerNameNav.textContent =
                customer.fullName ||
                "Profile";

        }


        /* -----------------------------------------
           CLOSE DROPDOWN INITIALLY
        ----------------------------------------- */

        if (customerDropdown) {

            customerDropdown.classList.remove(
                "show"
            );

        }


        console.log(
            "Customer account shown:",
            customer.fullName
        );
    }


    /* =========================================
       SHOW LOGGED-OUT CUSTOMER
    ========================================= */

    function showLoggedOutCustomer() {


        /* -----------------------------------------
           SHOW LOGIN
        ----------------------------------------- */

        if (openLoginButton) {

            openLoginButton.style.display =
                "";

        }


        /* -----------------------------------------
           SHOW SIGNUP
        ----------------------------------------- */

        if (openSignupButton) {

            openSignupButton.style.display =
                "";

        }


        /* -----------------------------------------
           HIDE CUSTOMER ACCOUNT
        ----------------------------------------- */

        if (customerAccount) {

            customerAccount.style.display =
                "none";

        }


        /* -----------------------------------------
           RESET CUSTOMER NAME
        ----------------------------------------- */

        if (customerNameNav) {

            customerNameNav.textContent =
                "Profile";

        }


        /* -----------------------------------------
           CLOSE DROPDOWN
        ----------------------------------------- */

        if (customerDropdown) {

            customerDropdown.classList.remove(
                "show"
            );

        }
    }


    /* =========================================
       RESTORE CUSTOMER LOGIN
       AFTER PAGE REFRESH
    ========================================= */

    function restoreLoggedInCustomer() {

        const savedCustomer =
            localStorage.getItem(
                "loggedInCustomer"
            );


        /* -----------------------------------------
           CUSTOMER NOT LOGGED IN
        ----------------------------------------- */

        if (!savedCustomer) {

            showLoggedOutCustomer();

            return;
        }


        try {

            const customer =
                JSON.parse(
                    savedCustomer
                );


            /* -----------------------------------------
               CHECK CUSTOMER DATA
            ----------------------------------------- */

            if (
                !customer ||
                !customer.customerId
            ) {

                throw new Error(
                    "Invalid customer session"
                );

            }


            console.log(
                "Restored Logged-In Customer:",
                customer
            );


            /* -----------------------------------------
               RESTORE CUSTOMER ID
            ----------------------------------------- */

            localStorage.setItem(
                "customerId",
                customer.customerId
            );


            /* -----------------------------------------
               UPDATE NAVBAR
            ----------------------------------------- */

            showLoggedInCustomer(
                customer
            );


        } catch (error) {

            console.error(
                "Unable to restore customer:",
                error
            );


            localStorage.removeItem(
                "loggedInCustomer"
            );

            localStorage.removeItem(
                "customerId"
            );


            showLoggedOutCustomer();
        }
    }


    /* =========================================
       LOGIN BUTTON
    ========================================= */

    if (openLoginButton) {

        openLoginButton.addEventListener(
            "click",
            openLogin
        );

    }


    /* =========================================
       SIGNUP BUTTON
    ========================================= */

    if (openSignupButton) {

        openSignupButton.addEventListener(
            "click",
            openSignup
        );

    }


    /* =========================================
       SWITCH → LOGIN
    ========================================= */

    if (switchToLogin) {

        switchToLogin.addEventListener(
            "click",
            openLogin
        );

    }


    /* =========================================
       SWITCH → SIGNUP
    ========================================= */

    if (switchToSignup) {

        switchToSignup.addEventListener(
            "click",
            openSignup
        );

    }


    /* =========================================
       CLOSE BUTTON
    ========================================= */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeModal
        );

    }


    /* =========================================
       CLICK OUTSIDE MODAL
    ========================================= */

    if (overlay) {

        overlay.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === overlay
                ) {

                    closeModal();

                }

            }
        );

    }


    /* =========================================
       ESC KEY
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                closeModal();

            }

        }
    );


    /* =========================================
       SIGNUP → SPRING BOOT
    ========================================= */

    if (signupForm) {

        signupForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const message =
                    document.getElementById(
                        "signupMessage"
                    );


                /* -----------------------------------------
                   CUSTOMER DATA
                ----------------------------------------- */

                const customerData = {

                    fullName:
                        document.getElementById(
                            "signupFullName"
                        ).value.trim(),

                    phone:
                        document.getElementById(
                            "signupPhone"
                        ).value.trim(),

                    email:
                        document.getElementById(
                            "signupEmail"
                        ).value.trim(),

                    passwordHash:
                        document.getElementById(
                            "signupPassword"
                        ).value,

                    address:
                        document.getElementById(
                            "signupAddress"
                        ).value.trim() || null,

                    gender:
                        document.getElementById(
                            "signupGender"
                        ).value || null,

                    dateOfBirth:
                        document.getElementById(
                            "signupDob"
                        ).value || null,

                    profileImage: null,

                    active: true
                };


                if (message) {

                    message.textContent =
                        "Creating your account...";

                }


                try {

                    /* =========================================
                       SEND SIGNUP REQUEST
                    ========================================= */

                    const response =
                        await fetch(
                            "http://localhost:8080/api/customers",
                            {

                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body:
                                    JSON.stringify(
                                        customerData
                                    )
                            }
                        );


                    /* =========================================
                       RESPONSE
                    ========================================= */

                    const data =
                        await response.json();


                    /* =========================================
                       SIGNUP FAILED
                    ========================================= */

                    if (!response.ok) {

                        throw new Error(
                            data.message ||
                            "Unable to create account."
                        );

                    }


                    console.log(
                        "Created Customer:",
                        data
                    );


                    /* =========================================
                       SAVE CUSTOMER
                    ========================================= */

                    localStorage.setItem(
                        "loggedInCustomer",
                        JSON.stringify(data)
                    );


                    localStorage.setItem(
                        "customerId",
                        data.customerId
                    );


                    /* =========================================
                       UPDATE NAVBAR IMMEDIATELY
                    ========================================= */

                    showLoggedInCustomer(
                        data
                    );


                    /* =========================================
                       SEND LOGIN EVENT
                    ========================================= */

                    window.dispatchEvent(
                        new CustomEvent(
                            "customerLoggedIn",
                            {
                                detail: data
                            }
                        )
                    );


                    if (message) {

                        message.textContent =
                            "Congratulations! Finally, you are now a customer of Khushi Beauty Parlour 💖";

                    }


                    /* =========================================
                       RESET FORM
                    ========================================= */

                    signupForm.reset();


                    /* =========================================
                       CLOSE MODAL
                    ========================================= */

                    setTimeout(
                        function () {

                            closeModal();

                        },
                        800
                    );


                } catch (error) {

                    console.error(
                        "Signup Error:",
                        error
                    );


                    if (message) {

                        message.textContent =
                            "Account creation failed. Make sure Spring Boot is running.";

                    }

                }

            }
        );

    }


    /* =========================================
       LOGIN → SPRING BOOT
    ========================================= */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const message =
                    document.getElementById(
                        "loginMessage"
                    );


                /* -----------------------------------------
                   EMAIL
                ----------------------------------------- */

                const email =
                    document.getElementById(
                        "loginEmail"
                    ).value.trim();


                /* -----------------------------------------
                   PASSWORD
                ----------------------------------------- */

                const password =
                    document.getElementById(
                        "loginPassword"
                    ).value;


                /* -----------------------------------------
                   VALIDATION
                ----------------------------------------- */

                if (!email || !password) {

                    if (message) {

                        message.textContent =
                            "Please enter email and password.";

                    }

                    return;
                }


                if (message) {

                    message.textContent =
                        "Logging in...";

                }


                try {

                    /* =========================================
                       SEND LOGIN REQUEST
                    ========================================= */

                    const response =
                        await fetch(
                            "http://localhost:8080/api/customers/login",
                            {

                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body:
                                    JSON.stringify({

                                        email: email,

                                        password: password

                                    })
                            }
                        );


                    /* =========================================
                       GET RESPONSE
                    ========================================= */

                    const data =
                        await response.json();


                    /* =========================================
                       LOGIN FAILED
                    ========================================= */

                    if (!response.ok) {

                        if (message) {

                            message.textContent =
                                typeof data === "string"
                                    ? data
                                    : "Invalid email or password.";

                        }

                        return;
                    }


                    /* =========================================
                       LOGIN SUCCESSFUL
                    ========================================= */

                    console.log(
                        "Logged in Customer:",
                        data
                    );


                    /* =========================================
                       SAVE CUSTOMER
                    ========================================= */

                    localStorage.setItem(
                        "loggedInCustomer",
                        JSON.stringify(data)
                    );


                    localStorage.setItem(
                        "customerId",
                        data.customerId
                    );


                    /* =========================================
                       UPDATE NAVBAR IMMEDIATELY
                    ========================================= */

                    showLoggedInCustomer(
                        data
                    );


                    /* =========================================
                       SEND LOGIN EVENT
                    ========================================= */

                    window.dispatchEvent(
                        new CustomEvent(
                            "customerLoggedIn",
                            {
                                detail: data
                            }
                        )
                    );


                    if (message) {

                        message.textContent =
                            "Login successful!";

                    }


                    /* =========================================
                       CLOSE LOGIN MODAL
                    ========================================= */

                    setTimeout(
                        function () {

                            closeModal();

                        },
                        800
                    );


                } catch (error) {

                    console.error(
                        "Login Error:",
                        error
                    );


                    if (message) {

                        message.textContent =
                            "Unable to connect to server. Make sure Spring Boot is running.";

                    }

                }

            }
        );

    }


    /* =========================================
       CUSTOMER PROFILE BUTTON
       OPEN / CLOSE DROPDOWN
    ========================================= */

    if (customerProfileButton) {

        customerProfileButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const customerId =
                    localStorage.getItem(
                        "customerId"
                    );


                if (!customerId) {

                    openLogin();

                    return;

                }


                if (customerDropdown) {

                    customerDropdown.classList.toggle(
                        "show"
                    );

                }

            }
        );

    }


    /* =========================================
       MY PROFILE
    ========================================= */

    if (openCustomerProfileButton) {

        openCustomerProfileButton.addEventListener(
            "click",
            function () {

                const customerId =
                    localStorage.getItem(
                        "customerId"
                    );


                if (!customerId) {

                    alert(
                        "Please login first."
                    );

                    openLogin();

                    return;

                }


                /* -----------------------------------------
                   CLOSE DROPDOWN
                ----------------------------------------- */

                if (customerDropdown) {

                    customerDropdown.classList.remove(
                        "show"
                    );

                }


                /* -----------------------------------------
                   OPEN PROFILE PAGE
                ----------------------------------------- */

                window.location.href =
                    "profile.html?customerId=" +
                    encodeURIComponent(
                        customerId
                    );

            }
        );

    }


    /* =========================================
       LOGOUT
    ========================================= */

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                /* -----------------------------------------
                   CLEAR CUSTOMER SESSION
                ----------------------------------------- */

                localStorage.removeItem(
                    "loggedInCustomer"
                );

                localStorage.removeItem(
                    "customerId"
                );


                /* -----------------------------------------
                   CLOSE DROPDOWN
                ----------------------------------------- */

                if (customerDropdown) {

                    customerDropdown.classList.remove(
                        "show"
                    );

                }


                /* -----------------------------------------
                   RESET NAVBAR
                ----------------------------------------- */

                showLoggedOutCustomer();


                /* -----------------------------------------
                   LOGOUT EVENT
                ----------------------------------------- */

                window.dispatchEvent(
                    new CustomEvent(
                        "customerLoggedOut"
                    )
                );


                console.log(
                    "Customer logged out successfully."
                );


                /* -----------------------------------------
                   RETURN HOME
                ----------------------------------------- */

                window.location.href =
                    "index.html";

            }
        );

    }


    /* =========================================
       CLOSE DROPDOWN WHEN CLICKING OUTSIDE
    ========================================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                customerAccount &&
                !customerAccount.contains(
                    event.target
                )
            ) {

                if (customerDropdown) {

                    customerDropdown.classList.remove(
                        "show"
                    );

                }

            }

        }
    );


    /* =========================================
       CUSTOMER LOGIN EVENT
       Useful for other JS files
    ========================================= */

    window.addEventListener(
        "customerLoggedIn",
        function (event) {

            const customer =
                event.detail;


            if (customer) {

                showLoggedInCustomer(
                    customer
                );

            }

        }
    );


    /* =========================================
       CUSTOMER LOGOUT EVENT
    ========================================= */

    window.addEventListener(
        "customerLoggedOut",
        function () {

            showLoggedOutCustomer();

        }
    );


    /* =========================================
       RESTORE LOGIN WHEN PAGE LOADS
    ========================================= */

    restoreLoggedInCustomer();

});