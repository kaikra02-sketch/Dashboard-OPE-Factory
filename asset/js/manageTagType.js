$(document).ready(function () {
    localStorage.clear();
    var tblTagType = $('#tblTagType').DataTable({
        "ajax": {
            "url": "../master/selectTagType",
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
            "data": "tag_type_id"
        },
        {
            "data": "tag_type_name"
        },
        {
            "data": "tag_type_detail"
        },
        {
            "data": "enable",
            "render": function (data, type, row, meta) {

                if (type === 'display') {
                    if (row.enable === '1') {
                        data = "Enable";
                        style = "font-weight: 500;padding: 7px 31px;border-radius: 5px;border: none;background: #1ECD97;color: white;cursor:unset ; text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.enable === '0') {
                        data = "Disable";
                        style = "font-weight: 500;padding: 7px 31px;border-radius:5px;border: none;background: #d25d5d;color: white;cursor:unset ; text-transform: unset;transition: background 0.4s ease-in-out;";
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
            "data": "enable",
            "render": function (data, type, row, meta) {
                console.log(data);
                if (type === 'display') {
                    if (row.enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableTagType(' + row.tag_type_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableTagType(' + row.tag_type_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeTagType" onclick = changeTagType(' + row.tag_type_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
                    var $user_img = full['updated_by'],
                        $name = full['updated_by'],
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
function createdTagType() {
    var eng = /^([a-z0-9\. / - ])+$/i;
    if ($("#inpTagTypeName").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter tag type name.',
        })
    } else if (eng.test($("#inpTagTypeName").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of tag type name.',
        })
    } else if ($("#inpTagTypeDetail").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter tag type detail.',
        })
    } else if (eng.test($("#inpTagTypeDetail").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of tag type detail.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register tag type detail.",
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
                    url: "../master/insertTagTypeDetail",
                    data: {
                        inpTagTypeName: $("#inpTagTypeName").val(),
                        inpTagTypeDetail: $("#inpTagTypeDetail").val()
                    },
                    beforeSend: function () {
                        $(".wrapper").attr('style', 'display');
                    },
                    error: function (request, status, error) {
                        alert("Error");
                    },
                    complete: function () {
                        $(".wrapper").attr('style', 'display:none');
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                            $('#mdlCreateTagtype').modal('hide');
                            $("#tblTagType").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully!',
                                text: 'Duplicate tag type!',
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
    $("#inpTagTypeName").val("");
    $("#inpTagTypeDetail").val("");
}
function changeStatusEnableTagType(idTagType) {
    var idTagType = idTagType;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable Tag Type!",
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
                url: "../master/changeStatusEnableTagType",
                data: {
                    data: idTagType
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
                    $("#tblTagType").DataTable().ajax.reload(null, false);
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
function changeStatusDisableTagType(idTagType) {
    var idTagType = idTagType;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable Tag Type!",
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
                url: "../master/changeStatusDisableTagType",
                data: {
                    data: idTagType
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
                    $("#tblTagType").DataTable().ajax.reload(null, false);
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
function changeTagType(idTagType) {
    $.ajax({
        type: "POST",
        url: "../master/selectTagTypeChange",
        data: {
            data: idTagType
        },
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                $('#inpTagTypeIDChange').val(value.tag_type_id);
                $('#inpTagTypeNameChange').val(value.tag_type_name);
                $('#inpTagTypeDetailChange').val(value.tag_type_detail);
            });
        }
    });
}
function changeTagTypeDetail() {
    var eng = /^([a-z0-9\. / - ])+$/i;
    if ($("#inpTagTypeNameChange").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter tag type name.',
        })
    } else if (eng.test($("#inpTagTypeNameChange").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of tag type name.',
        })
    } else if ($("#inpTagTypeDetailChange").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter tag type detail.',
        })
    } else if (eng.test($("#inpTagTypeDetailChange").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of tag type detail.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to update tag type detail.",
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
                    url: "../master/updateTagTypeDetail",
                    data: {
                        inpTagTypeIDChange: $("#inpTagTypeIDChange").val(),
                        inpTagTypeNameChange: $("#inpTagTypeNameChange").val(),
                        inpTagTypeDetailChange: $("#inpTagTypeDetailChange").val()
                    },
                    beforeSend: function () {
                        $(".wrapper").attr('style', 'display');
                    },
                    error: function (request, status, error) {
                        alert("Error");
                    },
                    complete: function () {
                        $(".wrapper").attr('style', 'display:none');
                    },
                    success: function (data) {
                        if (data == 1) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                            $('#mdlChangeTagType').modal('hide');
                            $("#tblTagType").DataTable().ajax.reload(null, false);
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully!',
                                text: 'Duplicate tag type!',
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