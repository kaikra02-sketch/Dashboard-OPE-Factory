$(document).ready(function () {
    localStorage.clear();
    var tblLineGroupToken = $('#tblLineGroupToken').DataTable({
        "ajax": {
            "url": "../master/selectLineGroupDetail",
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
            "data": "group_name"
        },
        {
            "data": "token_name"
        },
        {
            "data": "enable",
            "render": function (data, type, row, meta) {

                if (type === 'display') {
                    if (row.enable === '1') {
                        data = "Enable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #1ECD97;color: white;cursor:unset ; text-transform: unset; transition: background 0.4s ease-in-out;";
                    } else if (row.enable === '0') {
                        data = "Disable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; text-transform: unset; transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data + '</button>'
                }
                return data;
            }
        },
        {
            "data": "updated_date"
        },
        {
            "data": "fullname"
        },
        {
            "data": "id",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableToken(' + row.id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableToken(' + row.id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeLineToken" onclick = changeLineToken(' + row.id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
                    }
                }
                return data;
            }
        },
        ],
        "columnDefs": [
            {
                targets: 4,
                responsivePriority: 4,
                render: function (data, type, full, meta) {
                    var $user_img = full['sa_username'],
                        $name = full['sa_username'],
                        $post = full['fullname'];
                    if ($user_img) {
                        // For Avatar image
                        var $output = '<img src="../asset/img_emp/' + $user_img + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['fullname'],
                            $initials = $name.match(/\b\w/g) || [];
                        $initials = (($initials.shift() || '') + ($initials.pop() || '')).toUpperCase();
                        $output = '<span class="avatar-initial rounded-circle bg-label-' + $state + '">' + $initials + '</span>';
                    }
                    // Creates full output for row
                    var $row_output =
                        '<div class="d-flex justify-content-start align-items-center" style="margin-left: 20px;">' +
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
    new $.fn.dataTable.FixedHeader(tblLineGroupToken, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
function changeStatusEnableToken(idToken) {
    var idToken = idToken;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable line Group Token!",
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
                url: "../master/changeStatusEnableToken",
                data: {
                    data: idToken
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
                    $("#tblLineGroupToken").DataTable().ajax.reload(null, false);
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
function changeStatusDisableToken(idToken) {
    var idToken = idToken;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable line group token!",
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
                url: "../master/changeStatusDisableToken",
                data: {
                    data: idToken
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
                    $("#tblLineGroupToken").DataTable().ajax.reload(null, false);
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
function createdLineToken() {
    var eng = /^([a-z0-9\. / - ])+$/i;
    if ($("#inpLineGroupName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter group name.',
        })
    } else if (eng.test($("#inpLineGroupName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of group name.',
        })
    } else if ($("#inpLineTokenName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter token name.',
        })
    } else if (eng.test($("#inpLineTokenName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of token name.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register line group.",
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
                    url: "../master/insertLineGroupToken",
                    data: {
                        inpLineGroupName: $("#inpLineGroupName").val(),
                        inpLineTokenName: $("#inpLineTokenName").val()
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $('#mdlCreateLineToken').modal('hide');
                            $("#tblLineGroupToken").DataTable().ajax.reload(null, false)
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Duplicate Line Group Token!',
                            })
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
function resetRegister() {
    $("#inpLineGroupName").val("");
    $("#inpLineTokenName").val("");
}
function changeLineToken(id) {
    $.ajax({
        type: "POST",
        url: "../master/selectLineTokenDetail",
        data: {
            data: id
        },
        dataType: 'json',
        cache: false,
        success: function (data) {
            $.each(data, function (key, value) {
                $('#inpLineGroupNameChange').val(value.group_name);
                $('#inpLineTokenNameChange').val(value.token_name);
                $('#inpLineGroupNameIDChange').val(value.id);
            });
        }
    });
}
function changeLineTokenDetail() {
    var eng = /^([a-z0-9\. / - ])+$/i;
    if ($("#inpLineGroupNameChange").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter group name.',
        })
    } else if (eng.test($("#inpLineGroupNameChange").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of group name.',
        })
    } else if ($("#inpLineTokenNameChange").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter token name.',
        })
    } else if (eng.test($("#inpLineTokenNameChange").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of token name.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to updated line group.",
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
                    url: "../master/updatedLineTokenDetail",
                    data: {
                        inpLineGroupNameChange: $("#inpLineGroupNameChange").val(),
                        inpLineTokenNameChange: $("#inpLineTokenNameChange").val(),
                        inpLineGroupNameIDChange: $("#inpLineGroupNameIDChange").val()
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $('#mdlChangeLineToken').modal('hide');
                            $("#tblLineGroupToken").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unseccessful!',
                                text: 'Duplicate line group token.',
                            })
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
