
$(document).ready(function () {
    localStorage.clear();
    $('#mdlChangeLineMul').on('shown.bs.modal', function (e) {
        $('#selLineCodeChange').selectpicker('deselectAll')
    })
    var tblLineMultiple = $('#tblLineMultiple').DataTable({
        "ajax": {
            "url": "../master/getLineMultiDetail",
            "dataSrc": 'data',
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
            "data": "slmm_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.slmm_enable === '1') {
                        data = "Enable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    } else if (row.slmm_enable === '0') {
                        data = "Disable";
                        style = "padding: 7px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data + '</button>'
                }
                return data;
            }
        },
        {
            "data": "slmm_updated_date"
        },
        {
            "data": "fullname"
        },
        {
            "data": "slmm_enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.slmm_enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableLineMultiple(' + row.slmm_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.slmm_enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableLineMultiple(' + row.slmm_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeLineMul" onclick = changeLineMulti(\'' + row.slmm_id + '\',\'' + row.sec_name + '\'); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
                // alert("wow");
                $('select[name="selLineCode"]').empty();
                // $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    })
})
function changeLineMulti(idLineMul, department) {
    $("#selDepartmentChange").val(department);
    $("#inpSlmID").val(idLineMul);
    $('#selLineCodeChange').children().remove().end().append();
    $.ajax({
        type: "POST",
        url: "../leader/selLineCodeCreated",
        data: {
            data: department
        },
        dataType: 'json',
        success: function (data) {
            $('#selLineCodeChange').selectpicker('val', '');
            let option = '';
            data?.forEach(element => {
                option += `<option value="${element.line_cd}">${element.line_cd}</option>`;
            });
            $("#selLineCodeChange").html(option).selectpicker('refresh');
        }
    });
    setTimeout(function () {
        $.ajax({
            type: "POST",
            url: "../master/selLineCodeChange",
            data: {
                idLineMul: idLineMul,
                department: department
            },
            dataType: 'json',
            success: function (data) {
                $("#selLineCodeChange").selectpicker('destroy');
                const uniqueDepIds = Array.from(new Set(data.map(item => item.line_mul)));
                $('#selLineCodeChange').selectpicker('val', uniqueDepIds);
            }
        });
    }, 500);

}
function changeStatusEnableLineMultiple(idLineMul) {
    var idLineMul = idLineMul;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable line multiple!",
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
                url: "../master/changeStatusEnableLineMultiple",
                data: {
                    data: idLineMul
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
                    $("#tblLineMultiple").DataTable().ajax.reload(null, false);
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
function changeStatusDisableLineMultiple(idLineMul) {
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable line multiple!",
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
                url: "../master/changeStatusDisableLineMultiple",
                data: {
                    data: idLineMul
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
                    $("#tblLineMultiple").DataTable().ajax.reload(null, false);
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
$('#selDepartmentCreated').on('change', function () {
    var depCD = $(this).val();
    $('#selLineCodeCreated').children().remove().end().append();
    $.ajax({
        type: "POST",
        url: "../leader/selLineCodeCreated",
        data: {
            data: depCD
        },
        dataType: 'json',
        success: function (data) {
            $("#selLineCodeCreated").selectpicker('destroy');
            $('#selLineCodeCreated').selectpicker('val', '');
            let option = '';
            data?.forEach(element => {
                option += `<option value="${element.line_cd}">${element.line_cd}</option>`;
            });
            $("#selLineCodeCreated").html(option).selectpicker('refresh');
        }
    });
});
function createdLineMul() {
    if ($("#selDepartmentCreated").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please select department.',
        })
    } else if ($("#selLineCodeCreated").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please select line.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to create line multiple!",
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
                    url: "../master/createLineMul",
                    data: {
                        selDepartmentCreated: $("#selDepartmentCreated").val(),
                        selLineCodeCreated: $("#selLineCodeCreated").val(),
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
                        $("#tblLineMultiple").DataTable().ajax.reload(null, false);
                        $('#mdlCreateLineMultiple').modal('hide');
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
function changeLineMul() {
    // var line  = ("#selLineCodeChange").val();
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to change line multiple!",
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
                url: "../master/changeLineMul",
                data: {
                    inpSlmID: $("#inpSlmID").val(),
                    selDepartmentChange: $("#selDepartmentChange").val(),
                    selLineCodeChange: $("#selLineCodeChange").val()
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
                    $("#tblLineMultiple").DataTable().ajax.reload(null, false);
                    $('#mdlChangeLineMul').modal('hide');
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