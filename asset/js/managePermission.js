localStorage.clear();
$('#submit').click(function (e) {
    $("#menuSubnameHidden").attr('style', 'display:none');
    $("#registerPermissionHidden").attr('style', 'display:none');
    if ($("#permissionSelected").val() != null) {
        $("#permissionRegisterHidden").attr('style', 'display:inline');
        $("#menuGroupnameHidden").attr('style', 'display:inline');
        $("#datatablePermissionHidden").attr('style', 'display:inline');
        $('#datatablePermission').DataTable().clear().draw();
        $('#datatablePermission').DataTable().ajax.reload();
        $.ajax({
            type: "POST",
            url: "../administrator/menuGroupSelect",
            cache: false,
            dataType: 'json',
            success: function (data) {
                $("#menuGroupname").empty();
                $("#menuGroupname").html('<option value="" disabled="" selected="">Select Menu Group</option>');
                $.each(data, function (key, value) {
                    $("#menuGroupname").append('<option value="' + value.menug_id + '">' + value.menug_name + '</option>');
                });
            }
        });
        return false;
    } else {
        Swal.fire({
            icon: 'warning',
            title: 'No Data',
            text: 'Please select permission group!',
        })
    }
});
function resetPremission() {
    $.ajax({
        type: "POST",
        url: "../administrator/selPermission",
        dataType: 'json',
        success: function (data) {
            console.log(data);
            $('select[name="permissionSelected"]').empty();
            $('select[name="permissionSelected"]').append('<option value="" disabled="" selected="">Select Permission Group</option>');
            $.each(data, function (key, value) {
                $('select[name="permissionSelected"]').append('<option value="' + value.sug_id + '">' + value.name + '</option>');
            });
        }
    });
}
$(document).ready(function () {
    localStorage.clear();
    $.ajax({
        type: "POST",
        url: "../administrator/selPermission",
        dataType: 'json',
        success: function (data) {
            console.log(data);
            $('select[name="permissionSelected"]').empty();
            $('select[name="permissionSelected"]').append('<option value="" disabled="" selected="">Select Permission Group</option>');
            $.each(data, function (key, value) {
                $('select[name="permissionSelected"]').append('<option value="' + value.sug_id + '">' + value.name + '</option>');
            });
        }
    });
    
    var datatablePermission = $('#datatablePermission').DataTable({
        "ajax": {
            "type": "POST",
            "url": "../administrator/selPermissionDetail",
            "dataSrc": 'data',
            "data": function (d) {
                d.permissionSelected = $("#permissionSelected").val();
            },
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
            "data": "menug_name"
        },
        {
            "data": "menu_name"
        },
        {
            "data": "permission_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.permission_enable === '1') {
                        data_enable = "Enable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.permission_enable === '0') {
                        data_enable = "Disable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; font-weight:500; text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data_enable + '</button>'
                }
                return data;
            }
        },
        {
            "data": "permission_updated_date"
        },
        {
            "data": "fullname"
        },
        {
            "data": "permission_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.permission_enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnablePermission(' + row.permission_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.permission_enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisablePermission(' + row.permission_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                    }
                }
                return data;
            }
        },
        ],
        "columnDefs": [
            {
                targets: 5,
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
    new $.fn.dataTable.FixedHeader(datatablePermission, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    
    var datatablePermissionGroup = $('#datatablePermissionGroup').DataTable({
        "ajax": {
            "url": "../administrator/selPermissionGroup",
            "dataType": 'json',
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
            "data": "sug_id"
        },
        {
            "data": "name"
        },
        {
            "data": "enable",
            "render": function (data, type, row, meta) {

                if (type === 'display') {
                    if (row.enable === '1') {
                        data = "Enable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.enable === '0') {
                        data = "Disable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset; transition: background 0.4s ease-in-out;";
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
            "data": "FullName"
        },
        {
            "data": "sug_id",
            "render": function (data, type, row, meta) {
                // console.log(data);
                if (type === 'display') {
                    if (row.enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnablePermissionGroup(' + row.sug_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisablePermissionGroup(' + row.sug_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalChangePermissionGroup" onclick = changePermissionGroup(' + row.sug_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
                        $post = full['FullName'];
                    if ($user_img) {
                        // For Avatar image
                        var $output = '<img src="../asset/img_emp/' + $user_img + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['FullName'],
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
    new $.fn.dataTable.FixedHeader(datatablePermissionGroup, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$("#menuGroupname").on('change', function () {
    // alert("wow");
    var subMenu = $(this).val();
    $("#menuSubnameHidden").attr('style', 'display:inline');
    $("#registerPermissionHidden").attr('style', 'display:inline');
    $("#registerPermissionHidden").attr('style', 'margin-top:28px');
    $("#menuSubname").empty();
    $.ajax({
        type: "POST",
        url: "../administrator/menuGroupPerSelect",
        data: {
            subMenu: subMenu
        },
        cache: false,
        dataType: 'json',
        success: function (data) {
            $("#menuSubname").empty();
            $("#menuSubname").append('<option value="" disabled="" selected="">Select Sub Menu</option>');
            $.each(data, function (key, value) {
                $("#menuSubname").append('<option value="' + value.menu_id + '">' + value.menu_name + '</option>');
            });
        }
    });
});
$('#registerPermission').click(function (e) {
    if ($("#menuSubname").val() == null || $("#menuGroupname").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please select sub menu.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register menu.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, register it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../administrator/insPermission",
                    data: {
                        permissionSelected: $("#permissionSelected").val(),
                        menuSubname: $("#menuSubname").val(),
                    },
                    cache: false,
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
                            $("#datatablePermission").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Data menu duplicate! Please check detail.',
                            })
                        }
                        $("#subMenuName").val("");
                        $("#subMenuController").val("");
                    }
                })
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

        });
    }
    return false;
});
function changeStatusEnablePermission(PermissionID) {
    var PermissionID = PermissionID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable menu!",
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
                url: "../administrator/changeStatusEnablePermission",
                data: {
                    data: PermissionID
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
                    $("#datatablePermission").DataTable().ajax.reload(null, false);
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
function changeStatusDisablePermission(PermissionID) {
    var PermissionID = PermissionID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable menu!",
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
                url: "../administrator/changeStatusDisablePermission",
                data: {
                    data: PermissionID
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
                    $("#datatablePermission").DataTable().ajax.reload(null, false);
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
function registerPermissionGroup() {
    var eng = /^([a-z0-9\. ])+$/i;
    if ($("#permisionGroupName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter permission name.',
        })
    } else if (eng.test($("#permisionGroupName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of permission name.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register permission group.",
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
                    url: "../administrator/insPermsionGroup",
                    data: {
                        permisionGroupName: $("#permisionGroupName").val()
                    },
                    cache: false,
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
                            $("#datatablePermissionGroup").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Permission group duplicate! Please check detail.',
                            })
                        }
                        $("#permisionGroupName").val("");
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
        });
    }
    return false;
}
function changeStatusEnablePermissionGroup(PermissionID) {
    var PermissionID = PermissionID;

    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable permission group!",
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
                url: "../administrator/changeStatusEnablePermissionGroup",
                data: {
                    data: PermissionID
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
                    $("#datatablePermissionGroup").DataTable().ajax.reload(null, false);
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
function changeStatusDisablePermissionGroup(PermissionID) {
    // alert(PermissionID);
    var PermissionID = PermissionID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable menu!",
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
                url: "../administrator/changeStatusDisablePermissionGroup",
                data: {
                    data: PermissionID
                },
                success: function (data) {
                    // alert();
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    $("#datatablePermissionGroup").DataTable().ajax.reload(null, false);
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
function changePermissionGroup(PermissionID) {
    var PermissionID = PermissionID;
    $.ajax({
        type: "POST",
        url: "../administrator/selPermissionGroupChange",
        data: {
            data: PermissionID
        },
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                row = "<label>Permission Group Name</label>",
                    row += "<input type='text' id='permissionGroupName' name='permissionGroupName' class='form-control' value='" + value.name + "'></input>"
                row += "<input type='text' class='form-control' id='PermissionID' name='PermissionID' value='" + value.sug_id + "' hidden >"
            });
            $("#permissionGroupNameChange").html(row);
        }
    });
}
function changePremissionGroupName() {
    var eng = /^([a-z0-9\. ])+$/i;
    if ($("#permissionGroupName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter you permission name.',
        })
    } else if (eng.test($("#permissionGroupName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of permission group name.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to edit permission group name.",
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
                    url: "../administrator/changePremissionGroupName",
                    data: {
                        PermissionID: $("#PermissionID").val(),
                        permissionGroupName: $("#permissionGroupName").val()
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                            $("#datatablePermissionGroup").DataTable().ajax.reload(null, false);
                            $("#modalChangePermissionGroup").modal('hide');
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Permission group name duplicate! Please check detail.',
                            })
                        }
                    }
                })
            }
        })
    }
}
