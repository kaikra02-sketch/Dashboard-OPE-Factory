$(document).ready(function () {
    localStorage.clear();
    $(".wrapper").attr('style', 'display:none');
    // alert("wow");
});
function changeProfile() {
    var chkEmail = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    var chkInput = /^([a-z0-9\. -  ])+$/i;
    if (chkInput.test($("#inpFirstName").val()) == false || chkInput.test($("#inpLastName").val()) == false || chkEmail.test($("#inpEmail").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please check language of input or standard email!',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to update profile.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, update it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../setting/updateProfile",
                    data: {
                        inpFirstName: $("#inpFirstName").val(),
                        inpLastName: $("#inpLastName").val(),
                        inpEmail: $("#inpEmail").val()
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                        }
                    }
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                Swal.fire({
                    title: 'Cancelled',
                    text: 'Your data has not been updated.',
                    icon: 'error',
                    customClass: {
                        confirmButton: 'btn btn-success'
                    }
                });
            }
        })
    }
}
function changePassword() {
    if ($("#inpOldPassword").val() == "" || $("#inpNewPassword").val() == "" || $("#inpConfirmPassword").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please fill in complete information.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to update password.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, update it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../setting/updatePassword",
                    data: {
                        inpOldPassword: $("#inpOldPassword").val(),
                        inpNewPassword: $("#inpNewPassword").val(),
                        inpConfirmPassword: $("#inpConfirmPassword").val()
                    },
                    success: function (data) {
                        console.log(data)
                        if (data == 1) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                        } else if (data == 5) {
                            Swal.fire(
                                'Unsuccessful!',
                                'Old password is wrong.',
                                'warning'
                            )
                            $("#inpOldPassword").val("");
                        } else {
                            Swal.fire(
                                'Unsuccessful!',
                                'New password or confirm password is wrong.',
                                'warning'
                            )
                            $("#inpNewPassword").val("");
                            $("#inpConfirmPassword").val("");
                        }
                    }
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                Swal.fire({
                    title: 'Cancelled',
                    text: 'Your data has not been updated.',
                    icon: 'error',
                    customClass: {
                        confirmButton: 'btn btn-success'
                    }
                });
            }
        })
    }
}
