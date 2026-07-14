$(document).ready(function () {
    localStorage.clear();
    $(".wrapper").attr('style', 'display:none');
    var tblLossByLine = $('#tblLossByLine').DataTable({
        "ajax": {
            "type": "POST",
            "url": "../master/selLossLineDetail",
            "data": function (d) {
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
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
            "data": "sec_name"
        },
        {
            "data": "line_cd"
        },
        {
            "data": "enable",
            "render": function (data, type, row, meta) {

                if (type === 'display') {
                    if (row.enable === '1') {
                        data_enable = "Enable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.enable === '0') {
                        data_enable = "Disable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ;font-weight: 500; text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data_enable + '</button>'
                }
                return data;
            }
        },
        {
            "data": "fullname"
        },
        // {
        //     "data": "updated_date"
        // },
        {
            "data": "updated_by",
            "render": function (data, type, row, meta) {
                console.log(data);
                if (type === 'display') {
                    if (row.enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableLossLine(' + row.line_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.enable === '1' || row.enable === '9') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableLossLine(' + row.line_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeLossLine" onclick = chnageLossLine(' + row.line_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
                    }

                }
                return data;
            }
        },
        ],
        "columnDefs": [
            {
                targets: 3,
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
    new $.fn.dataTable.FixedHeader(tblLossByLine, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    $('select[name="selDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
    $(function () {
        $("#selAll").click(function () {
            $('.case').attr('checked', this.checked);
        });
        $(".case").click(function () {
            if ($(".case").length == $(".case:checked").length) {
                $("#selAll").attr("checked", "checked");
            } else {
                $("#selAll").removeAttr("checked");
            }
        });
    });
});
function toggle(source) {
    var checkboxes = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i] != source)
            checkboxes[i].checked = source.checked;
    }
}
$('#btnSearchLineByLoss').click(function (e) {
    $('#tblLossByLine').DataTable().clear().draw();
    $('#tblLossByLine').DataTable().ajax.reload();
    return false;
});
function changeStatusEnableLossLine(idLine) {
    var idLine = idLine;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable loss group!",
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
                url: "../master/changeStatusEnableLossLine",
                data: {
                    data: idLine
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
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    $("#tblLossByLine").DataTable().ajax.reload(null, false);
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
function changeStatusDisableLossLine(idLine) {
    var idLine = idLine;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable loss group!",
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
                url: "../master/changeStatusDisableLossLine",
                data: {
                    data: idLine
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
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    $("#tblLossByLine").DataTable().ajax.reload(null, false);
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
function chnageLossLine(idLine) {
    var idLine = idLine;
    alert(idLine);
    var row = "";
    $.ajax({
        type: "POST",
        url: "../master/selLineAll",
        data: {
            data: idLine
        },
        dataType: 'json',
        cache: false,
        beforeSend: function () {
            $(".wrapper").attr('style', 'display');
        },
        error: function (request, status, error) {
            alert("Error");
        },
        success: function (data) {
            $.ajax({
                type: "POST",
                url: "../master/selCheckLossLine",
                data: {
                    data: idLine
                },
                dataType: 'json',
                cache: false,
                complete: function () {
                    $(".wrapper").attr('style', 'display:none');
                },
                success: function (data1) {
                    $.each(data, function (key, value) {
                        check = "";
                        $.each(data1, function (key, valueCheckLossLine) {
                            if (valueCheckLossLine.loss_id == value.id) {
                                // console.log(valueCheckLossLine.loss_id + ":::::::" + value.id);
                                check = "checked";
                            }
                            $("#shwLine").html('<span id="shwLineCode" style="color:#313735;">' + value.line_cd + '</span>');
                            $("#inpLossLine").html('<input type="text" id="inpLossLineCode" name="inpLossLineCode"  value=' + valueCheckLossLine.line_id + '>' + valueCheckLossLine.line_id + '>');
                        })
                        row += "<div class='col-md-6' style='padding:2.5px;'>"
                        row += "<input type='checkbox' class='form-check-input'  value=" + value.id + " name='id[]' id='id' " + check + "> " + value.loss_cd + " : " + value.description_en + ""
                        row += "</div>";
                    });
                    $("#shwLoss").html(row);
                }
            })
        }
    })
}
function changeLossLineDetail() {
    alert($("#id").val());
    if ($("#id").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please select loss code.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to change loss line!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, updated it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../master/changeLossLineDetail",
                    data: $("#frmDataLossLine").serialize(),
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
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            // $('#Modal_edit_per').modal('hide');
                            $("#tblLossByLine").DataTable().ajax.reload(null, false);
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