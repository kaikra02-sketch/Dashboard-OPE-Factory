
$(document).ready(function () {
    localStorage.clear();
    $('#modalCreateAccount').on('shown.bs.modal', function (e) {
        $('#selectSection').selectpicker('deselectAll')
    })
    // $('.text:contains(K1PD01)').parent('a').trigger('click');
    
    var datatableAccountDetail = $('#datatableAccountDetail').DataTable({
        "ajax": {
            "url": "../administrator/selAccountDetail",
            "dataType": 'Json',
            beforeSend: function () {
                $(".wrapper").attr('style', 'display');
            },
            error: function (request, status, error) {
                alert("Error");
            },
            complete: function () {
                $(".wrapper").attr('style', 'display:none');
            },
        },
        "columns": [{
            "data": "NO"
        },
        {
            "data": "name"
        },
        {
            "data": "sa_fname"
        },
        {
            "data": "sa_lname"
        },
        {
            "data": "sa_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.sa_enable === '1') {
                        statusAccount = "Enable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.sa_enable === '0') {
                        statusAccount = "Disable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + statusAccount + '</button>'
                }
                return data;
            }
        },
        {
            "data": "sa_updated_date"
        },
        {
            "data": "sa_id",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.sa_enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnable(' + row.sa_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.sa_enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisable(' + row.sa_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalChangeAccount" onclick="selDataAccount(' + row.sa_id + ')" style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
                    }
                }
                return data;
            }
        },
        ],
        "columnDefs": [
            {
                targets: 1,
                responsivePriority: 4,
                render: function (data, type, full, meta) {
                    var $user_img = full['sa_username'],
                        $name = full['sa_username'],
                        $post = full['name'];
                    if ($user_img) {
                        // For Avatar image
                        var $output = '<img src="../asset/img_emp/' + $user_img + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['sa_fname'],
                            $initials = $name.match(/\b\w/g) || [];
                        $initials = (($initials.shift() || '') + ($initials.pop() || '')).toUpperCase();
                        $output = '<span class="avatar-initial rounded-circle bg-label-' + $state + '">' + $initials + '</span>';
                    }
                    // Creates full output for row
                    var $row_output =
                        '<div class="d-flex justify-content-start align-items-center">' +
                        '<div class="avatar-wrapper">' +
                        '<div class="avatar me-2">' +
                        $output +
                        '</div>' +
                        '</div>' +
                        '<div class="d-flex flex-column">' +
                        '<span class="emp_name text-truncate">' +
                        $name +
                        '</span>' +
                        '<small class="emp_post text-truncate text-muted">' +
                        $post +
                        '</small>' +
                        '</div>' +
                        '</div>';
                    return $row_output;
                }
            },
        ],
    });
    new $.fn.dataTable.FixedHeader(datatableAccountDetail, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    $.ajax({
        type: "POST",
        url: "../administrator/getPermissionAccount",
        data: '',
        dataType: 'json',
        success: function (data) {
            var row = '';
            row += '<select id="selPermissionGroup" name="selPermissionGroup" class="select2-icons form-select" style="font-weight: 400;" required disabled>',
                row += ' <option value="" disabled="" selected=""> Select Your Group</option>',
                $.each(data, function (key, value) {
                    row += '<option value="' + value.sug_id + '">' + value.name + '</option> '
                });
            $("#selectGroupPermission").html(row);
        }
    });
    $.ajax({
        type: "POST",
        url: "../administrator/getPermissionAccount",
        data: '',
        dataType: 'json',
        success: function (data) {
            var row = '';
            row += '<select id="editPermissionGroup" name="editPermissionGroup" class="select2-icons form-select" style="font-weight: 400;" >',
                row += ' <option value="" disabled="" selected=""> Select Your Group</option>',
                $.each(data, function (key, value) {
                    row += '<option value="' + value.sug_id + '">' + value.name + '</option> '
                });
            $("#selectGroupPermissionEdit").html(row);
        }
    });
});
function clearModalCreateAccount() {
    $("#inpUsername").val("");
    $("#inpPassword").val("");
    $("#inpFirstName").val("");
    $("#inpLastName").val("");
    $("#selPermissionGroup").val("");
    $("#inpEmail").val("");
    $('.filter-option-inner').html('<div class="filter-option-inner-inner">Select Your Section</div>');
}
function changeStatusEnable(idAccount) {
    var idAccount = idAccount;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable account!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, enable it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../administrator/changeStatusEnable",
                data: {
                    data: idAccount
                },
                success: function (data) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    $("#datatableAccountDetail").DataTable().ajax.reload(null, false);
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
function changeStatusDisable(idAccount) {

    var idAccount = idAccount;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable account!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, disable it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../administrator/changeStatusDisable",
                data: {
                    data: idAccount
                },
                success: function (data) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    $("#datatableAccountDetail").DataTable().ajax.reload(null, false);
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
function checkDataUser() {
    var dataUsername = $("#inpUsername").val();
    if (dataUsername.length == 5) {
        const subscribeInputPassword = document.getElementById('inpPassword');
        const subscribeInputFirstName = document.getElementById('inpFirstName');
        const subscribeInputLastName = document.getElementById('inpLastName');
        const subscribeInputinpEmail = document.getElementById('inpEmail');
        const subscribeInputselPermissionGroup = document.getElementById('selPermissionGroup');
        subscribeInputPassword.removeAttribute('disabled');
        subscribeInputFirstName.removeAttribute('disabled');
        subscribeInputLastName.removeAttribute('disabled');
        subscribeInputinpEmail.removeAttribute('disabled');
        subscribeInputselPermissionGroup.removeAttribute('disabled');
    } else {
        Swal.fire({
            title: 'Data not found!',
            text: 'This username does not actually exist .',
            icon: 'warning',
            customClass: {
                confirmButton: 'btn btn-success'
            }
        });
        $("#inpUsername").val("");
    }
}
function createAccount() {
    var eng = /^([A-Z a-z 0-9 - / @ ])+$/i;
    var chkEmail = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if ($("#inpUsername").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter username.',
        })
    } else if (eng.test($("#inpUsername").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of username.',
        })
    } else if ($("#inpPassword").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter password.',
        })
    } else if (eng.test($("#inpPassword").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of password.',
        })
    } else if ($("#inpFirstName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter first name.',
        })
    } else if (eng.test($("#inpFirstName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of first name.',
        })
    } else if ($("#inpLastName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter last name.',
        })
    } else if (eng.test($("#inpLastName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of last name.',
        })
    } else if ($("#inpEmail").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter email.',
        })
    } else if (chkEmail.test($("#inpEmail").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check type of email.',
        })
    } else if ($("#selPermissionGroup").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select permission group.',
        })
    } else if ($("#selectSection").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select section.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register new account.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, save it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../administrator/createAccount",
                    data: {
                        inpUsername: $("#inpUsername").val(),
                        inpPassword: $("#inpPassword").val(),
                        inpFirstName: $("#inpFirstName").val(),
                        inpLastName: $("#inpLastName").val(),
                        inpEmail: $("#inpEmail").val(),
                        selPermissionGroup: $("#selPermissionGroup").val(),
                        selectSection: $("#selectSection").val()
                    },
                    cache: false,
                    success: function (data) {
                        // alert(data);
                        $("#nicesang").DataTable().ajax.reload(null, false);
                        $('#exampleModal').modal('hide');
                        if (data == '1') {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $("#datatableAccountDetail").DataTable().ajax.reload(null, false);
                            $('#modalCreateAccount').modal('hide');
                        } else {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unseccessful!',
                                text: 'Duplicate Data Employee.',
                            })
                            $("#inpUsername").val("");
                            $("#inpPassword").val("");
                            $("#inpFirstName").val("");
                            $("#inpLastName").val("");
                            $("#selPermissionGroup").val("");
                            $("#inpEmail").val("");
                            $('.filter-option-inner').html('<div class="filter-option-inner-inner">Select Your Section</div>');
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
function selDataAccount(saID) {
    var saID = saID;
    $("#editSelectSection").val("");
    $.ajax({
        type: "POST",
        url: "../administrator/selDataAccount",
        data: {
            data: saID
        },
        dataType: 'json',
        success: function (data) {
            var row1 = ''; var html2 = ''; var row2 = ''; var row4 = ''; var row3 = ''; var row5 = ''; var name_line = ''; var row7 = '';
            $.ajax({
                type: "POST",
                url: "../administrator/selDataPermission",
                data1: '',
                dataType: 'json',
                success: function (data1) {
                    console.log(data1);
                    $.each(data, function (key, value) {
                        row = ''
                        $.each(data1, function (key, value1) {
                            if (value.sug_id == value1.sug_id) {
                                html1 = '<option selected value="' + value1.sug_id + '">' + value1.name + '</option> ';
                            } else {
                                html1 = '<option value="' + value1.sug_id + '">' + value1.name + '</option> ';
                            }
                            row += html1;
                        });
                        $('#editPermissionGroup').html(row);
                        var pass_es = value.sa_password;
                        var pas = atob(pass_es);
                        $('#saID').val(value.sa_id);
                        $('#editUsernameHid').val(value.sa_username);
                        $('#editUsername').val(value.sa_username);
                        $('#editPassword').val(pas);
                        $('#editFirstName').val(value.sa_fname);
                        $('#editLastName').val(value.sa_lname);
                        $('#editEmail').val(value.sa_email);

                        
                    });
                }
            });
            const uniqueDepIds = Array.from(new Set(data.map(item => item.dep_id)));
            $('#editSelectSection').selectpicker('val', uniqueDepIds);
        }
    });
}
function updateAccount() {
    var eng = /^([A-Z a-z 0-9 - / @ ])+$/i;
    var chkEmail = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    // alert($("#saID").val() + $("#editUsername").val() + $("#editPassword").val() + $("#editFirstName").val() + $("#editLastName").val() + $("#editEmail").val() + $("#editPermissionGroup").val() + $("#editSelectSection").val());

    if ($("#editUsername").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter username.',
        })
    } else if (eng.test($("#editUsername").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of username.',
        })
    } else if ($("#editPassword").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter password.',
        })
    } else if (eng.test($("#editPassword").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of password.',
        })
    } else if ($("#editFirstName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter first name.',
        })
    } else if (eng.test($("#editFirstName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of first name.',
        })
    } else if ($("#editLastName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter last name.',
        })
    } else if (eng.test($("#editLastName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of last name.',
        })
    } else if ($("#editEmail").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter email.',
        })
    } else if (chkEmail.test($("#editEmail").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check type of email.',
        })
    } else if ($("#editPermissionGroup").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select permission group.',
        })
    } else if ($("#editSelectSection").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select section.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to update account.",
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
                    url: "../administrator/updateAccount",
                    data: {
                        saID: $("#saID").val(),
                        inpUsername: $("#editUsername").val(),
                        inpPassword: $("#editPassword").val(),
                        inpFirstName: $("#editFirstName").val(),
                        inpLastName: $("#editLastName").val(),
                        inpEmail: $("#editEmail").val(),
                        selPermissionGroup: $("#editPermissionGroup").val(),
                        selectSection: $("#editSelectSection").val()
                    },
                    cache: false,
                    success: function (data) {
                        // alert(data)
                        console.log(data)
                        if (data == 1) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $("#datatableAccountDetail").DataTable().ajax.reload(null, false);
                            $('#modalChangeAccount').modal('hide');
                            $("#saID").val("");
                            $("#inpUsername").val("");
                            $("#inpPassword").val("");
                            $("#inpFirstName").val("");
                            $("#inpLastName").val("");
                            $("#selPermissionGroup").val("");
                            $("#inpEmail").val("");
                            $('.filter-option-inner').html('<div class="filter-option-inner-inner">Select Your Section</div>');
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