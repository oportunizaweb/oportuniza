
document.addEventListener("DOMContentLoaded", function () {

    // Localiza todos os botões de indicação
    const referralButtons = document.querySelectorAll(
        "[data-referral-link]"
    );

    referralButtons.forEach(function (button) {

        const referralLink = button.dataset.referralLink;

        // Verifica se existe um link configurado
        const linkIsValid =
            referralLink &&
            referralLink.trim() !== "" &&
            referralLink !== "SEU_LINK_DE_INDICACAO_AQUI" &&
            /^https?:\/\//i.test(referralLink);

        if (linkIsValid) {

            button.href = referralLink;
            button.target = "_blank";
            button.rel = "noopener noreferrer";

        } else {

            button.removeAttribute("href");

            button.addEventListener("click", function (event) {

                event.preventDefault();

                alert(
                    "O link de indicação desta plataforma ainda não foi configurado. Volte em breve!"
                );

            });

        }

    });

});
