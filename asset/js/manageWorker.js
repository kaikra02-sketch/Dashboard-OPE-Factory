
$(document).ready(function () {
    localStorage.clear();
    $(".wrapper").attr('style', 'display:none');
    $('#mdlCreateWorker').on('shown.bs.modal', function (e) {
        $('#selLine').selectpicker('deselectAll')
    })
    var tblWorkerDetail = $('#tblWorkerDetail').DataTable({
        "ajax": {
            "url": "../leader/selWorkerDetail",
            "dataType": 'Json',
            "data": function (d) {
                d.selDepartment = $("#selDepartment").val();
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
        },
        "columns": [{
            "data": "NO"
        },
        {
            "data": "sau_fname"
        },
        {
            "data": "sau_fname"
        },
        {
            "data": "sau_lname"
        },
        {
            "data": "sau_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.sau_enable === '1') {
                        statusAccount = "Enable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.sau_enable === '0') {
                        statusAccount = "Disable";
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + statusAccount + '</button>'
                }
                return data;
            }
        },
        {
            "data": "sau_updated_date",
        },
        {
            "data": "sau_id",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.sau_enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusWorkerEnable(' + row.sau_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.sau_enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusWorkerDisable(' + row.sau_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeWorker" onclick="selDataWorker(' + row.sau_id + ')" style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
                    // alert(full);
                    var $user_img = full['sau_username'],
                        $name = full['sau_username'],
                        $post = full['sec_name'] + ' | ' + full['mp_name'];
                    if ($user_img) {
                        // alert($user_img);
                        // For Avatar image
                        var $output = '<img id="imageElement" src="../asset/img_emp/' + $user_img + '.jpg" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['sec_name'],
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
    new $.fn.dataTable.FixedHeader(tblWorkerDetail, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    $('#selDepartmentCreated').on('change', function () {
        var depCD = $(this).val();
        $('#selLine').children().remove().end().append();
        $.ajax({
            type: "POST",
            url: "../leader/selLineCodeCreated",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                $("#selLine").selectpicker('destroy');
                $('#selLine').selectpicker('val', '');
                let option = '';
                data?.forEach(element => {
                    option += `<option value="${element.line_id}">${element.line_cd}</option>`;
                });
                $("#selLine").html(option).selectpicker('refresh');
            }
        });
    });

    $('#selDepartmentEdit').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../leader/selLineCodeCreated",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                $("#selLineEdit").selectpicker('destroy');

                let option = '';
                data?.forEach(element => {
                    option += `<option value="${element.line_cd}">${element.line_cd}</option>`;
                });
                $("#selLineEdit").html(option).selectpicker('refresh');
            }
        });
    });
});
function clearModalCreateWorker() {
    $("#inpUsername").val("");
    $("#inpFirstName").val("");
    $("#inpLastName").val("");
    $("#selPosition").val("");
    $("#selDepartmentCreated").val("");
    $('.filter-option-inner').html('<div class="filter-option-inner-inner">Select Your Section</div>');
}
function checkDataWorker() {
    var dataUsername = $("#inpUsername").val();
    if (dataUsername.length == 5) {
        const subscribeInputFirstName = document.getElementById('inpFirstName');
        const subscribeInputLastName = document.getElementById('inpLastName');
        const subscribeInputPosition = document.getElementById('selPosition');
        const subscribeInputselDepartmentCreated = document.getElementById('selDepartmentCreated');
        subscribeInputFirstName.removeAttribute('disabled');
        subscribeInputLastName.removeAttribute('disabled');
        subscribeInputPosition.removeAttribute('disabled');
        subscribeInputselDepartmentCreated.removeAttribute('disabled');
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
function createWorker() {
    var eng = /^([A-Z a-z 0-9 - / @ ])+$/i;
    // alert($("#inpUsername").val());
    // alert($("#inpFirstName").val());
    // alert($("#inpLastName").val());
    // alert($("#selPosition").val());
    // alert($("#selDepartmentCreated").val());
    // alert($("#selLine").val());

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
    } else if ($("#selPosition").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter position.',
        })
    } else if ($("#selDepartmentCreated").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select department.',
        })
    } else if ($("#selLine").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select line.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register new worker.",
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
                    url: "../leader/createWorker",
                    data: {
                        inpUsername: $("#inpUsername").val(),
                        inpFirstName: $("#inpFirstName").val(),
                        inpLastName: $("#inpLastName").val(),
                        inpPosition: $("#selPosition").val(),
                        selDepartment: $("#selDepartmentCreated").val(),
                        selLine: $("#selLine").val()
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
                            $("#tblWorkerDetail").DataTable().ajax.reload(null, false);
                            $('#mdlCreateWorker').modal('hide');
                        } else {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unseccessful!',
                                text: 'Duplicate Data Employee.',
                            })
                            $("#inpUsername").val("");
                            $("#inpFirstName").val("");
                            $("#inpLastName").val("");
                            $("#selPosition").val("");
                            $("#selDepartmentCreated").val("");
                            $("#selLine").val("");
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
$('#btnSearchWorker').click(function (e) {
    $('#tblWorkerDetail').DataTable().clear().draw();
    $('#tblWorkerDetail').DataTable().ajax.reload();
    return false;
});
function changeStatusWorkerEnable(SauID) {
    var SauID = SauID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable Worker!",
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
                url: "../leader/changeStatusWorkerEnable",
                data: {
                    data: SauID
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
                    $("#tblWorkerDetail").DataTable().ajax.reload(null, false);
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
function changeStatusWorkerDisable(SauID) {
    var SauID = SauID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable Worker!",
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
                url: "../leader/changeStatusWorkerDisable",
                data: {
                    data: SauID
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
                    $("#tblWorkerDetail").DataTable().ajax.reload(null, false);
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
function selDataWorker(saID) {
    var saID = saID;
    // alert(saID);
    $("#selLineEdit").val("");
    var row2 = '';
    var row3 = '';
    var row4 = '';
    var row5 = '';
    var row6 = '';
    var row7 = '';
    var line = '';
    $.ajax({
        type: "POST",
        url: "../leader/getWorkerDetail",
        data: {
            id: saID
        },
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                $('#inpUsernameEdit').val(value.sau_username);
                $('#saID').val(value.sau_id);
                $('#inpFirstNameEdit').val(value.sau_fname);
                $('#inpLastNameEdit').val(value.sau_lname);
                $.ajax({
                    type: "POST",
                    url: "../leader/getPositionWorker",
                    dataType: 'json',
                    success: function (data) {

                        $.each(data, function (key, valueWorkerPosition) {
                            if (value.mp_id == valueWorkerPosition.mp_id) {
                                row4 += '<option selected value="' + value.mp_id + '">' + value.mp_name + '</option>';
                            } else {
                                row4 += '<option value="' + valueWorkerPosition.mp_id + '">' + valueWorkerPosition.mp_name + '</option>';
                            }
                        })
                        row3 += row4;
                        $('#selPositionEdit').html(row3);
                    }
                })
                $.ajax({
                    type: "POST",
                    url: "../leader/getDepartmentWorker",
                    dataType: 'json',
                    success: function (data) {
                        row6 += '<option selected value="' + value.sec_name + '">' + value.sec_name + '</option>';
                        $.each(data, function (key, valueDepartmentWorker) {
                            if (valueDepartmentWorker.dep_id != value.dep_id) {
                                row6 += '<option value="' + valueDepartmentWorker.sec_name + '">' + valueDepartmentWorker.sec_name + '</option>';
                            }
                        })
                        row5 += row6;
                        $('#selDepartmentEdit').html(row5);
                    }
                })
                var depCD = value.sec_name;
            })
            setTimeout(function () {
            $.ajax({
                type: "POST",
                url: "../leader/selLineCodeCreated",
                data: {
                    data: $('#selDepartmentEdit').val()
                },
                dataType: 'json',
                success: function (data) {
                    $("#selLineEdit").selectpicker('destroy');
                    let option = '';
                    data?.forEach(element => {
                        option += `<option value="${element.line_cd}">${element.line_cd}</option>`;
                    });
                    $("#selLineEdit").html(option).selectpicker('refresh');
                }
            });
            }, 400)
            setTimeout(function () {
                $.ajax({
                    type: "POST",
                    url: "../leader/getWorkerLine",
                    data: {
                        id: saID,
                    },
                    dataType: 'json',
                    success: function (data) {
                        $("#selLineEdit").selectpicker('destroy');
                        const uniqueDepIds = Array.from(new Set(data.map(item => item.line_cd)));
                        $('#selLineEdit').selectpicker('val', uniqueDepIds);
                    }
                });
            },500)
        }
    });
}
function updateWorker() {
    var eng = /^([A-Z a-z 0-9 - / @ ])+$/i;
    var chkEmail = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if ($("#inpUsernameEdit").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter username.',
        })
    } else if (eng.test($("#inpUsernameEdit").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of username.',
        })
    } else if ($("#inpFirstNameEdit").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter first name.',
        })
    } else if (eng.test($("#inpFirstNameEdit").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of first name.',
        })
    } else if ($("#inpLastNameEdit").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please enter last name.',
        })
    } else if (eng.test($("#inpLastNameEdit").val()) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please check language of last name.',
        })
    } else if ($("#selDepartmentEdit").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select department.',
        })
    } else if ($("#selLineEdit").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unseccussful!',
            text: 'Incomplete information! Please select section line.',
        })
    } else {
        // alert($("#saID").val() + ' ' + $("#inpUsernameEdit").val() + ' ' + $("#inpFirstNameEdit").val() + ' ' + $("#inpLastNameEdit").val() + ' ' + $("#selPositionEdit").val() + ' ' + $("#selDepartmentEdit").val() + ' ' + $("#selLineEdit").val());
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to update worker.",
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
                // alert($("#saID").val() + ' ' + $("#inpUsernameEdit").val() + ' ' + $("#inpFirstNameEdit").val() + ' ' + $("#selDepartmentEdit").val() + ' ' + $("#selLineEdit").val());
                $.ajax({
                    type: "POST",
                    url: "../leader/updateWorker",
                    data: {
                        saID: $("#saID").val(),
                        inpUsername: $("#inpUsernameEdit").val(),
                        inpFirstName: $("#inpFirstNameEdit").val(),
                        inpLastName: $("#inpLastNameEdit").val(),
                        selPositionEdit: $("#selPositionEdit").val(),
                        selDepartmentEdit: $("#selDepartmentEdit").val(),
                        selLineEdit: $("#selLineEdit").val()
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
                            $("#tblWorkerDetail").DataTable().ajax.reload(null, false);
                            $('#mdlChangeWorker').modal('hide');
                            // $("#saID").val("");
                            // $("#inpUsernameEdit").val("");
                            // $("#inpFirstNameEdit").val("");
                            // $("#inpLastNameEdit").val("");
                            // $("#selPositionEdit").val("");
                            // $("#selDepartmentEdit").val("");
                            // $("#selLineEdit").val("");
                            // $('.filter-option-inner').html('<div class="filter-option-inner-inner">Select Your Section</div>');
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

