/* =====================================================
   CONTACT PAGE - WHATSAPP INTEGRATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const serviceButtons =
        document.querySelectorAll(".service-option");

    const servicesInput =
        document.getElementById("services");

    const sendButton =
        document.getElementById("sendButton");

    const successMessage =
        document.getElementById("successMessage");


    /* ==========================================
       SERVICE SELECTION
    ========================================== */

    serviceButtons.forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            const selectedServices = [];

            document
                .querySelectorAll(".service-option.active")
                .forEach(activeButton => {

                    selectedServices.push(
                        activeButton.textContent.trim()
                    );

                });

            servicesInput.value =
                selectedServices.join(", ");

        });

    });


    /* ==========================================
       SEND TO WHATSAPP
    ========================================== */

    sendButton.addEventListener("click", () => {

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const organization =
            document.getElementById("organization").value.trim();

        const services =
            document.getElementById("services").value.trim();

        const message =
            document.getElementById("message").value.trim();


        /* ==========================================
           VALIDATION
        ========================================== */

        if (!name) {

            alert("Please enter your name.");
            document.getElementById("name").focus();
            return;

        }


        if (!email) {

            alert("Please enter your email.");
            document.getElementById("email").focus();
            return;

        }


        if (!validateEmail(email)) {

            alert("Please enter a valid email address.");
            document.getElementById("email").focus();
            return;

        }


        if (!services) {

            alert("Please select at least one service.");
            return;

        }


        if (!message) {

            alert("Please enter your message.");
            document.getElementById("message").focus();
            return;

        }


        /* ==========================================
           YOUR WHATSAPP NUMBER
           
           IMPORTANT:
           Replace this number with yours.

           India example:
           919876543210

           Do NOT use:
           +91
           spaces
           brackets
           hyphens
        ========================================== */

        const whatsappNumber = "8983792701";


        /* ==========================================
           CREATE WHATSAPP MESSAGE
        ========================================== */

        const whatsappMessage = `
━━━━━━━━━━━━━━━━━━━━
       NEW WEBSITE ENQUIRY
━━━━━━━━━━━━━━━━━━━━

👤 Name:
${name}

📧 Email:
${email}

🏢 Organization:
${organization || "Not provided"}

🛠️ Services Required:
${services}

💬 Message:
${message}

━━━━━━━━━━━━━━━━━━━━
Sent from your website
━━━━━━━━━━━━━━━━━━━━
`;


        /* ==========================================
           ENCODE MESSAGE
        ========================================== */

        const encodedMessage =
            encodeURIComponent(whatsappMessage);


        /* ==========================================
           WHATSAPP URL
        ========================================== */

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;


        /* ==========================================
           OPEN WHATSAPP
        ========================================== */

        window.open(
            whatsappURL,
            "_blank"
        );


        /* ==========================================
           SHOW SUCCESS MESSAGE
        ========================================== */

        successMessage.classList.add("show");


        /*
         * Change button temporarily
         */

        const originalButton =
            sendButton.innerHTML;

        sendButton.innerHTML =
            `<span>WhatsApp ↗</span>`;


        setTimeout(() => {

            sendButton.innerHTML =
                originalButton;

        }, 3000);

    });


    /* ==========================================
       EMAIL VALIDATION
    ========================================== */

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

});