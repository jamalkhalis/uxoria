<?php

    // Include the email recipient address from a separate file
    include 'email.php';


    /**
     * Function to sanitize input data to prevent XSS attacks
     * @param string $data
     * @return string
     */
    function sanitizeInput($data) {
        return htmlspecialchars(stripslashes(trim($data)));
    }


    // Sanitize and validate input data
    $fullNameContactForm = sanitizeInput($_POST['fullNameContactForm']);
    $emailAddressContactForm = filter_var(sanitizeInput($_POST['emailAddressContactForm']), FILTER_VALIDATE_EMAIL);
    $phoneNumberContactForm = sanitizeInput($_POST['phoneNumberContactForm']);
    $messageSubjectContactForm = sanitizeInput($_POST['messageSubjectContactForm']);
    $messageContentContactForm = sanitizeInput($_POST['messageContentContactForm']);


    // Check if email is valid
    if ($emailAddressContactForm === false) {
        die("Invalid email address");
    }


    // Email headers
    $mailheader = "From: ".$fullNameContactForm." <".$emailAddressContactForm.">\r\n";
    $mailheader .= "MIME-Version: 1.0\r\n";
    $mailheader .= "Content-Type: text/html; charset=UTF-8\r\n";


    // Compose the HTML email content
    $htmlContent = "<br><strong>Full Name: </strong> ".$fullNameContactForm."<br>";
    $htmlContent .= "<strong>Email Address: </strong> ".$emailAddressContactForm."<br>";
    $htmlContent .= "<strong>Phone Number: </strong> ".$phoneNumberContactForm."<br>";
    $htmlContent .= "<strong>Subject: </strong> ".$messageSubjectContactForm."<br><br><br>";
    $htmlContent .= "<strong>Message: </strong> <br><br>".nl2br($messageContentContactForm)."<br><br><br><br><br><br><br>";


    // Dynamic separator line matching text length
    $noteText = "----- &nbsp;&nbsp;&nbsp; Note: This email was sent from your website! &nbsp;&nbsp;&nbsp; -----";
    $separatorLine = str_repeat("-", strlen(strip_tags($noteText)) - 16);
    

    $htmlContent .= "<small>$separatorLine<br>";
    $htmlContent .= "$noteText<br>";
    $htmlContent .= "$separatorLine</small><br>";


    // Send the email and check if it was successful
    if (mail($recipient, $messageSubjectContactForm, $htmlContent, $mailheader)) {
        echo 'Email Sent';
    } else {
        echo 'Email not sent. Please try again later.';
    }

?>
