$(document).ready(function () {
    localStorage.clear();
    $.ajax({
        type: "POST",
        url: "../administrator/selMenu",
        dataType: 'json',
        success: function (data) {
            $('select[name="menuSelected"]').empty();
            $('select[name="menuSelected"]').append('<option value="" disabled="" selected="">Select Menu</option>');
            $.each(data, function (key, value) {
                $('select[name="menuSelected"]').append('<option value="' + value.menug_id + '">' + value.menug_name + '</option>');
            });
        }
    });
    var datatableMenu = $('#datatableMenu').DataTable({
        "ajax": {
            "type": "POST",
            "url": "../administrator/selMenuDetail",
            "dataSrc": 'data',
            "data": function (d) {
                d.menuSelected = $("#menuSelected").val();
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
        "columns": [
            { "data": "no" },
            { "data": "menu_name" },
            { "data": "menu_method" },
            {
                "data": "menu_status",
                "render": function (data, type, row, meta) {

                    if (type === 'display') {
                        if (row.menu_status === '1') {
                            data = "Enable";
                            style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                        } else if (row.menu_status === '0') {
                            data = "Disable";
                            style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset; transition: background 0.4s ease-in-out;";
                        }
                        data = '<button style="' + style + '">' + data + '</button>'
                    }
                    return data;
                }
            },
            { "data": "menu_updated_date" },
            { "data": "fullname" },
            {
                "data": "menu_status",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        var menuID = row.menu_id;
                        if (row.menu_status === '0') {
                            data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableMenu(' + row.menu_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                        } else if (row.menu_status === '1') {
                            data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableMenu(' + row.menu_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                            data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalChangeMenu" onclick = changeMenu(' + row.menu_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
                    var $user_img = full['menu_updated_by'],
                        $name = full['menu_updated_by'],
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
});
$('#submit').click(function (e) {
    if ($("#menuSelected").val() != null) {
        $("#menuRegisterHidden").attr('style', 'display:inline');
        $("#menuGroupnameHidden").attr('style', 'display:inline');
        $("#menuSubnameHidden").attr('style', 'display:inline');
        $("#registerMenuHidden").attr('style', 'display:inline');
        $("#registerMenuHidden").attr('style', 'margin-top:28px');
        $("#datatableMenuHidden").attr('style', 'display:inline');
        $('#datatableMenu').DataTable().clear().draw();
        $('#datatableMenu').DataTable().ajax.reload();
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
            text: 'Please select menu!',
        })
    }
});
$('#registerMenu').click(function (e) {
    var eng = /^([a-z0-9\./ () ])+$/i;
    if ($("#menuName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu name.',
        })
    } else if ($("#menuController").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu controller.',
        })
    } else if (eng.test($("#menuName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu name.',
        })
    } else if (eng.test($("#menuController").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu controller.',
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
                    url: "../administrator/insMenu",
                    data: {
                        menuName: $("#menuName").val(),
                        menuController: $("#menuController").val(),
                        menuSelected: $("#menuSelected").val(),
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
                            $("#datatableMenu").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Data menu duplicate! Please check detail.',
                            })
                        }
                        $("#menuName").val("");
                        $("#menuController").val("");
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
function changeStatusEnableMenu(menuID) {
    var menuID = menuID;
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
                url: "../administrator/changeStatusEnableMenu",
                data: {
                    data: menuID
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
                    $("#datatableMenu").DataTable().ajax.reload(null, false);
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
function changeStatusDisableMenu(menuID) {
    var menuID = menuID;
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
                url: "../administrator/changeStatusDisableMenu",
                data: {
                    data: menuID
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
                    $("#datatableMenu").DataTable().ajax.reload(null, false);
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
function changeMenu(menuID) {
    var menuID = menuID;
    // alert(menuID);
    $.ajax({
        type: "POST",
        url: "../administrator/selChangeMenu",
        data: {
            data: menuID
        },
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                $("#inpChangeMenuID").val(value.menu_id);
                $("#inpChangeMenuGroupID").val(value.menug_id);
                $("#inpChangeMenuName").val(value.menu_name);
                $("#inpChangeMenuController").val(value.menu_method);
                $("#inpChangeMenuOrder").val(value.menu_order_no);
            });
        }
    });
}
function changeMenuDetail() {
    var eng = /^([a-z0-9\. / ])+$/i;
    // alert($("#inpChangeMenuName").val());
    // alert($("#inpChangeMenuController").val());
    // alert($("#inpChangeMenuOrder").val());
    if (eng.test($("#inpChangeMenuName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu name.',
        })
    } else if (eng.test($("#inpChangeMenuController").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu controller.',
        })
    } else if (eng.test($("#inpChangeMenuOrder").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter number only.',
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
                    url: "../administrator/changeMenuMain",
                    data: {
                        inpChangeMenuID: $("#inpChangeMenuID").val(),
                        inpChangeMenuGroupID: $("#inpChangeMenuGroupID").val(),
                        inpChangeMenuName: $("#inpChangeMenuName").val(),
                        inpChangeMenuController: $("#inpChangeMenuController").val(),
                        inpChangeMenuOrder: $("#inpChangeMenuOrder").val()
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
                            $("#datatableMenu").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Permission group duplicate! Please check detail.',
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
        });
    }
}
function registerMenuGroup() {
    var eng = /^([a-z0-9\. () - -  ])+$/i;
    if ($("#inpMenuGroupName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu group name.',
        })
    } else if (eng.test($("#inpMenuGroupName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu group name.',
        })
    } else if ($("#inpMenuGroupIcon").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu group icon.',
        })
    } else if (eng.test($("#inpMenuGroupIcon").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu group icon.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register menu group.",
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
                    url: "../administrator/insertMenuGroup",
                    data: {
                        inpMenuGroupName: $("#inpMenuGroupName").val(),
                        inpMenuGroupIcon: $("#inpMenuGroupIcon").val()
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
                            $("#datatableMenuGroup").DataTable().ajax.reload(null, false);
                            $("#inpMenuGroupName").val("");
                            $("#inpMenuGroupIcon").val("");
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Menu group duplicate! Please check detail.',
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
        });
    }
    return false;
}
$(document).ready(function () {
    localStorage.clear();
    var datatableMenuGroup = $('#datatableMenuGroup').DataTable({
        "destroy": true,
        "searching": false,
        "ajax": {
            "url": "../administrator/selMenuGroup",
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
            "data": "menug_id"
        },
        {
            "data": "menug_name"
        },
        {
            "data": "menug_enable",
            "render": function (data, type, row, meta) {

                if (type === 'display') {
                    if (row.menug_enable === '1') {
                        data_enable = "Enable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: white;cursor:unset ;font-weight: 500; text-transform: unset; transition: background 0.4s ease-in-out;";
                    } else if (row.menug_enable === '0') {
                        data_enable = "Disable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset; transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data_enable + '</button>'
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
            "data": "menug_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.menug_enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableMenuGroup(' + row.menug_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.menug_enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableMenuGroup(' + row.menug_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalChangeMenuGroup" onclick = changeMenuGroup(' + row.menug_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
});
function changeStatusEnableMenuGroup(menuID) {
    var menuID = menuID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable menu group!",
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
                url: "../administrator/changeStatusEnableMenuGroup",
                data: {
                    data: menuID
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
                    $("#datatableMenuGroup").DataTable().ajax.reload(null, false);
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
function changeStatusDisableMenuGroup(menuID) {
    var menuID = menuID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable menu group!",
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
                url: "../administrator/changeStatusDisableMenuGroup",
                data: {
                    data: menuID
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
                    $("#datatableMenuGroup").DataTable().ajax.reload(null, false);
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
function changeMenuGroup(menuID) {
    $.ajax({
        type: "POST",
        url: "../administrator/changeMenuGroup",
        data: {
            data: menuID,
        },
        cache: false,
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                console.log(value);
                $("#inpChangeMenuGroupID").val(value.menug_id);
                $("#inpChangeMenuGroupName").val(value.menug_name);
                $("#inpChangeMenuGroupIcon").val(value.menug_icon);
            });
        }
    });
}
function changeMenuGroupDetail() {
    var eng = /^([a-z0-9\. - -  ])+$/i;
    if ($("#inpChangeMenuGroupName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu group name.',
        })
    } else if (eng.test($("#inpChangeMenuGroupName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu group name.',
        })
    } else if ($("#inpChangeMenuGroupIcon").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter menu group icon.',
        })
    } else if (eng.test($("#inpChangeMenuGroupIcon").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of menu group icon.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to change menu group.",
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
                    url: "../administrator/changeMenuGroupInsert",
                    data: {
                        inpChangeMenuGroupID: $("#inpChangeMenuGroupID").val(),
                        inpChangeMenuGroupName: $("#inpChangeMenuGroupName").val(),
                        inpChangeMenuGroupIcon: $("#inpChangeMenuGroupIcon").val()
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
                            $("#datatableMenuGroup").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessful!',
                                text: 'Menu group duplicate! Please check detail.',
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
        });
    }
    return false;
}
