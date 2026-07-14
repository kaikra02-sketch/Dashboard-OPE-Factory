$(document).ready(function () {
    localStorage.clear();
    var datatableLineMaster = $('#datatableLineMaster').DataTable({
        "ajax": {
            "type": "POST",
            "url": "../master/selLineMaster",
            "data": function (d) {
                d.selectDepartment = $("#selectDepartment").val();
                d.selectLineCode = $("#selectLineCode").val();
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
            "data": "dep_cd"
        },
        {
            "data": "line_cd"
        },
        {
            "data": "line_name"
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
                        style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                    }
                    data = '<button style="' + style + '">' + data + '</button>'
                }
                return data;
            }
        },
        {
            "data": "fullname"
        },
        {
            "data": "anydesk",
            "render": function (data, type, row, meta) {
                if (row.anydesk != null && row.anydesk != 0) {
                    data = row.anydesk;
                    data = '<a style="font-weight: 700;color: #ff7000;" href="anydesk:' + row.anydesk + '">' + row.anydesk + '</a>'
                    
                } else if (row.anydesk == null || row.anydesk === '0') {
                    data = '<a>-</a>'
                }
                return data;
            }
        },
        {
            "data": "enable",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.enable === '0') {
                        data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnable(' + row.line_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                    } else if (row.enable === '1') {
                        data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisable(' + row.line_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalChangeLineMaster" onclick = changeLineMaster(' + row.line_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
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
    $('select[name="selectDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                // console.log(data);
                $('select[name="selectLineCode"]').empty();
                $('select[name="selectLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selectLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
    new $.fn.dataTable.FixedHeader(datatableLineMaster, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$('#submit').click(function (e) {
    $('#datatableLineMaster').DataTable().clear().draw();
    $('#datatableLineMaster').DataTable().ajax.reload();
    return false;
});
$(document).ready(function () {
    $('select[name="selectDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                // console.log(data);
                $('select[name="selectLineCode"]').empty();
                $('select[name="selectLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selectLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});
function changeStatusEnable(lineID) {
    var lineID = lineID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable line!",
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
                url: "../master/changeStatusEnableLine",
                data: {
                    data: lineID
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
                    $("#datatableLineMaster").DataTable().ajax.reload(null, false);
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
function changeStatusDisable(lineID) {
    var lineID = lineID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable line!",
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
                url: "../master/changeStatusDisableLine",
                data: {
                    data: lineID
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
                    $("#datatableLineMaster").DataTable().ajax.reload(null, false);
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
function changeLineMaster(lineID) {
    var lineID = lineID;
    $(".wrapper").attr('style', 'display');
    $.ajax({
        type: "POST",
        url: "../master/selChangeLineMaster",
        data: {
            data: lineID
        },
        dataType: 'json',
        success: function (data) {
            $.ajax({
                type: "POST",
                url: "../master/selTagType",
                data: {
                    data: lineID
                },
                dataType: 'json',
                success: function (dataValue) {
                    $.each(data, function (key, value) {
                        // console.log(value);
                        $('#anydesk').val(value.anydesk);
                        $('#lineID').val(lineID);
                        $('#nameLined').html(' <h5 class="modal-title" id="backDropModalTitle">LINE MASTER DETAIL | ' + value.line_cd + ' </h5>');
                        if (value.chk_sys_flg == '1') {
                            row = "<label for='nameBackdrop' class='form-label' >Use new FA system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row += "<label>"
                            row += "<input type='checkbox' value='" + value.chk_sys_flg + "' id='newfa' name='newfa' onclick = changeflgnewfaa(" + value.chk_sys_flg + "); ><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>NEW FA</span>"
                            row += "</label>"
                            row += "</div>"
                        } else {
                            row = "<label for='nameBackdrop' class='form-label' >Use new FA system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row += "<div class='cat action'>"
                            row += "<label>"
                            row += "<input type='checkbox' value='0' id='newfa' name='newfa' onclick = changeflgnewfa(" + value.chk_sys_flg + "); ><span1 style='color: white;font-size:14px;'>NEW FA</span1 style='color: white;'>"
                            row += "</label>"
                            row += "</div>"
                        }
                        if (value.chk_pick_flg == '1') {
                            row1 = "<label for='nameBackdrop' class='form-label' >Use picking system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row1 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row1 += "<label>"
                            row1 += "<input type='checkbox' value='" + value.chk_pick_flg + "' id='picking' name='picking' onclick = changeflgpickk(" + value.chk_pick_flg + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>PICKING</span>"
                            row1 += "</label>"
                            row1 += "</div>"
                        } else {
                            row1 = "<label for='nameBackdrop' class='form-label' >Use picking system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row1 += "<div class='cat action'>"
                            row1 += "<label>"
                            row1 += "<input type='checkbox' value='0' id='picking' name='picking' onclick = changeflgpick(" + value.chk_pick_flg + ");><span1 style='color: white;font-size:14px;'>PICKING</span1 style='color: white;'>"
                            row1 += "</label>"
                            row1 += "</div>"
                        }
                        if (value.chk_qgate_flg == '1') {
                            row2 = "<label for='nameBackdrop' class='form-label' >Use q-gate system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row2 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row2 += "<label>"
                            row2 += "<input type='checkbox' value='" + value.chk_qgate_flg + "' id='qget' name='qget' onclick = changeflgqgett(" + value.chk_qgate_flg + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>Q-GATE</span>"
                            row2 += "</label>"
                            row2 += "</div>"
                        } else {
                            row2 = "<label for='nameBackdrop' class='form-label' >Use q-gate system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row2 += "<div class='cat action'>"
                            row2 += "<label>"
                            row2 += "<input type='checkbox' value='0' id='qget' name='qget' onclick = changeflgqget(" + value.chk_qgate_flg + ");><span1 style='color: white;font-size:14px;'>Q-GATE</span1 style='color: white;'>"
                            row2 += "</label>"
                            row2 += "</div>"
                        }
                        if (value.chk_spec_line == '1') {
                            row3 = "<label for='nameBackdrop' class='form-label' >Use manual actual <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row3 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row3 += "<label>"
                            row3 += "<input type='checkbox' value='" + value.chk_spec_line + "' id='spacial' name='spacial' onclick = changeflgspecc(" + value.chk_spec_line + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>SPECIAL LINE</span>"
                            row3 += "</label>"
                            row3 += "</div>"
                        } else {
                            row3 = "<label for='nameBackdrop' class='form-label' >Use manual actual <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row3 += "<div class='cat action'>"
                            row3 += "<label>"
                            row3 += "<input type='checkbox' value='0' id='spacial' name='spacial' onclick = changeflgspec(" + value.chk_spec_line + ");><span1 style='color: white;font-size:14px;'>SPECIAL LINE</span1 style='color: white;'>"
                            row3 += "</label>"
                            row3 += "</div>"
                        }
                        if (value.tag_type != '') {
                            row4 = "<label for='nameBackdrop' class='form-label' >Use tag type <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row4 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row4 += "<label>"
                            row4 += "<select class='custom-select mb-3' style='width: 100%;height: 53px;color: white;font-size: 14px;text-align: center;font-weight: 600;background: #27a395;/* background:#26a495;color:white; */border: 1px solid #525a64;' name='tagtype' id='tagtype'>"
                            $.each(dataValue, function (key, valueTag) {
                                if (value.tag_type == valueTag.tag_type_id) {
                                    row4 += '<option selected value="' + valueTag.tag_type_id + '">' + valueTag.tag_type_name + '</option>'
                                } else {
                                    row4 += '<option value="' + valueTag.tag_type_id + '">' + valueTag.tag_type_name + '</option>'
                                }
                            });
                            row4 += "</select>"
                            row4 += "</label>"
                            row4 += "</div>"
                        }
                        if (value.tag_issue_flg == '1') {
                            row5 = "<label for='nameBackdrop' class='form-label' >Use condition tag <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row5 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row5 += "<label>"
                            row5 += "<input type='checkbox' value='" + value.tag_issue_flg + "' id='tagissue' name='tagissue' onclick = changeflgtagiss(" + value.tag_issue_flg + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>TAG ISSUE</span>"
                            row5 += "</label>"
                            row5 += "</div>"
                        } else {
                            row5 = "<label for='nameBackdrop' class='form-label' >Use condition tag <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row5 += "<div class='cat action'>"
                            row5 += "<label>"
                            row5 += "<input type='checkbox' value='0' id='tagissue' name='tagissue' onclick = changeflgtagis(" + value.tag_issue_flg + ");><span1 style='color: white;font-size:14px;'>TAG ISSUE</span1 style='color: white;'>"
                            row5 += "</label>"
                            row5 += "</div>"
                        }
                        if (value.chk_loss_focus == '1') {
                            row6 = "<label for='nameBackdrop' class='form-label' >Use loss focus <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row6 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row6 += "<label>"
                            row6 += "<input type='checkbox' value='" + value.chk_loss_focus + "' id='lossfissue' name='lossfissue' onclick = changeflglossfissuee(" + value.chk_loss_focus + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>LOSS FOCUS</span>"
                            row6 += "</label>"
                            row6 += "</div>"
                        } else {
                            row6 = "<label for='nameBackdrop' class='form-label' >Use loss focus <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row6 += "<div class='cat action'>"
                            row6 += "<label>"
                            row6 += "<input type='checkbox' value='0' id='lossfissue' name='lossfissue' onclick = changeflglossfissue(" + value.chk_loss_focus + ");><span1 style='color: white;font-size:14px;'>LOSS FOCUS</span1 style='color: white;'>"
                            row6 += "</label>"
                            row6 += "</div>"
                        }
                        if (value.mold_flg == '1') {
                            row7 = "<label for='nameBackdrop' class='form-label' >Use mold <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row7 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row7 += "<label>"
                            row7 += "<input type='checkbox' value='" + value.mold_flg + "' id='moldissue' name='moldissue' onclick = changeflgMoldIssuee(" + value.mold_flg + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>MOLD</span>"
                            row7 += "</label>"
                            row7 += "</div>"
                        } else {
                            row7 = "<label for='nameBackdrop' class='form-label' >Use mold <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row7 += "<div class='cat action'>"
                            row7 += "<label>"
                            row7 += "<input type='checkbox' value='0' id='moldissue' name='moldissue' onclick = changeflgMoldIssue(" + value.mold_flg + ");><span1 style='color: white;font-size:14px;'>MOLD</span1 style='color: white;'>"
                            row7 += "</label>"
                            row7 += "</div>"
                        }
                        if (value.line_con_flg == '1') {
                            row8 = "<label for='nameBackdrop' class='form-label' >Use condition mold <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
                            row8 += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
                            row8 += "<label>"
                            row8 += "<input type='checkbox' value='" + value.line_con_flg + "' id='lineconissue' name='lineconissue' onclick = changeflgLineCIssuee(" + value.line_con_flg + ");><span style='background:#26a495;color:white;height: 53px; font-size: 14px;'>LINE COND</span>"
                            row8 += "</label>"
                            row8 += "</div>"
                        } else {
                            row8 = "<label for='nameBackdrop' class='form-label' >Use condition mold <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
                            row8 += "<div class='cat action'>"
                            row8 += "<label>"
                            row8 += "<input type='checkbox' value='0' id='lineconissue' name='lineconissue' onclick = changeflgLineCIssue(" + value.line_con_flg + ");><span1 style='color: white;font-size:14px;'>LINE COND</span1 style='color: white;'>"
                            row8 += "</label>"
                            row8 += "</div>"
                        }
                        if (value.station_no != '') {
                            row9 = "<label for='nameBackdrop' class='form-label' >Use cavity mold</label>"
                            row9 += "<div class='cat action'>"
                            row9 += "<input min='0' name='quantity' id='quantity' value='0' style='width: 100%;text-align: center;height: 53px; font-size: 14px;background: #4a4a4a;color: white;border-radius: 5px;border: 1px solid #4a4a4a;' value='" + value.station_no + "' type='text'>"
                            row9 += "</div>"
                        } else {
                            row9 = "<label for='nameBackdrop' class='form-label' >Use cavity mold</label>"
                            row9 += "<div class='cat action'>"
                            row9 += "<input min='0' name='quantity' id='quantity' value='0' style='font-weight: 600;width: 100%;text-align: center;height: 53px; font-size: 14px;background: #4a4a4a;color: white;border-radius: 5px;border: 1px solid #4a4a4a;' value='" + value.station_no + "' type='text'>"
                            row9 += "</div>"
                        } if (value.man_limit != '') {
                            row10 = "<label for='nameBackdrop' class='form-label' >Use man limit</label>"
                            row10 += "<div class='cat action'>"
                            row10 += "<input name='manlimit' id='manlimit' style='font-weight: 600;width: 100%;text-align: center;height: 53px; font-size: 14px;background: #4a4a4a;color: white;border-radius: 5px;border: 1px solid #4a4a4a;' onchange=checklimit(this.value) value='" + value.man_limit + "' type='text'>"
                            row10 += "</div>"
                        }
                        row11 = "<label for='nameBackdrop' class='form-label' >Setting break time</label>"
                        row11 += "<div class='cat action'>"
                        row11 += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#manageBreaktime' id='button-2' style='background: #4120a4;border: 1px solid #4a4a4a;color: #ffffff;height: 53px;width: 100%;font-weight: 700;font-size: 14px;' onclick=changeBreaktime('" + value.line_cd + "');><i class='bx bxs-time-five' style='padding: 10px;font-size: 20px;'></i>MANAGE BREAK TIME</button>"
                        row11 += "</div>"

                        row12 = "<label for='nameBackdrop' class='form-label' >Setting menu app</label>"
                        row12 += "<div class='cat action'>"
                        row12 += "<button class='button1' type='button' data-bs-toggle='modal' data-bs-target='#manageMenuApp' id='button-2' style='background: #bb2391;border: 1px solid #4a4a4a;color: #ffffff;height: 53px;width: 100%;font-weight: 700;font-size: 14px;' onclick=manageMenu('" + value.line_cd + "');><i class='bx bxl-windows' style='padding: 10px;font-size: 20px;'></i>MANAGE MENU APPLICATION</button>"
                        row12 += "</div>"
                        $('#nameLine').html('<h5 class="modal-title" id="backDropModalTitle">SETTING MENU APP | '+ value.line_cd +' </h5>');
                        // $("#nightmooza").val(value.line_cd);
                    });
                    $('#btnNewFa').html(row);
                    $('#btnPicking').html(row1);
                    $('#btnQgate').html(row2);
                    $('#btnQgateSpec').html(row3);
                    $('#btnLossFocus').html(row6);
                    $('#btnConditionTag').html(row5);
                    $('#btnTagtype').html(row4);
                    $('#btnMold').html(row7);
                    $('#btnConditionMold').html(row8);
                    $('#btnCavityMold').html(row9);
                    $('#btnManLimit').html(row10);
                    $('#breaktime').html(row11);
                    $('#controlMenu').html(row12);
                }
            });
        }
    });
    $(".wrapper").attr('style', 'display:none');
}
function checklimit(id) {
    if (id < 6) {
        Swal.fire(
            'Data Incorrect!',
            'Your man less than 6 man.',
            'warning'
        )
        $("#btnManLimit").val("6")
    }
}
function changeflgnewfa(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use new FA system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="newfa" name="newfa" onclick = changeflgnewfaa("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">NEW FA</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnNewFa').html(row);
}
function changeflgnewfaa(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use new FA system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="newfa" name="newfa" onclick = changeflgnewfa("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">NEW FA</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnNewFa').html(row);
}
function changeflgpick(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use picking system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="picking" name="picking" onclick = changeflgpickk("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">PICKING</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnPicking').html(row);
}
function changeflgpickk(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use picking system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="picking" name="picking" onclick = changeflgpick("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">PICKING</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnPicking').html(row);
}
function changeflgqget(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use q-gate system <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="qget" name="qget" onclick = changeflgqgett("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">Q-GATE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnQgate').html(row);
}
function changeflgqgett(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use q-gate system <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="qget" name="qget" onclick = changeflgqget("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">Q-GATE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnQgate').html(row);
}
function changeflgspec(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use manual actual <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="spacial" name="spacial" onclick = changeflgspecc("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">SPECIAL LINE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnQgateSpec').html(row);
}
function changeflgspecc(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use manual actual <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="spacial" name="spacial" onclick = changeflgspec("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">SPECIAL LINE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnQgateSpec').html(row);
}
function changeflgtagt(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use tag type <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="tagtype" name="tagtype" onclick = changeflgtagtt("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">TAG TYPE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnTagtype').html(row);
}
function changeflgtagtt(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use tag type <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="tagtype" name="tagtype" onclick = changeflgtagt("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">TAG TYPE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnTagtype').html(row);
}
function changeflgtagis(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use condition tag <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="tagissue" name="tagissue" onclick = changeflgtagiss("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">TAG ISSUE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnConditionTag').html(row);
}
function changeflgtagiss(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use condition tag <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="tagissue" name="tagissue" onclick = changeflgtagis("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">TAG ISSUE</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnConditionTag').html(row);
}
function changeflglossfissue(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use loss focus <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="lossfissue" name="lossfissue" onclick = changeflglossfissuee("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">LOSS FOCUS</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnLossFocus').html(row);
}
function changeflglossfissuee(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use loss focus <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="lossfissue" name="lossfissue" onclick = changeflglossfissue("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">LOSS FOCUS</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnLossFocus').html(row);
}
function changeflgMoldIssue(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >USE Mold <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="moldissue" name="moldissue" onclick = changeflgMoldIssuee("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">MOLD</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnMold').html(row);
}
function changeflgMoldIssuee(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >USE Mold <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="moldissue" name="moldissue" onclick = changeflgMoldIssue("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">MOLD</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnMold').html(row);
}
function changeflgLineCIssue(id) {
    if (id == 0) {
        row = "<label for='nameBackdrop' class='form-label' >Use condition mold <i class='menu-icon tf-icons bx bx-check' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="1" id="lineconissue" name="lineconissue" onclick = changeflgLineCIssuee("1");><span style="background:#26a495;color:white;height: 53px; font-size: 14px;">LINE COND</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnConditionMold').html(row);
}
function changeflgLineCIssuee(id) {
    if (id == 1) {
        row = "<label for='nameBackdrop' class='form-label' >Use condition mold <i class='menu-icon tf-icons bx bx-x' style='margin-top:-3px;'></i></label>"
        row += "<div class='cat action' style='margin: 4px;background-color: #ffffff4a;border-radius: 4px; border: 1px solid #00000085;'>"
        row += "<label>"
        row += '<input type="checkbox" value="0" id="lineconissue" name="lineconissue" onclick = changeflgLineCIssue("0");><span style="background-color: #4a4a4a;    color: white;height: 53px; font-size: 14px;">LINE COND</span>'
        row += "</label>"
        row += "</div>"
    }
    $('#btnConditionMold').html(row);
}
function changeBreaktime(line) {
    var LINE = line;
    $("#inpBreakTime").val("");
    $("#inpAutoBreakTime").val("");
    $("#lineDetail").html('LINE CD | <span style="color: #515151;font-weight: 600;">' + LINE + '</span></span>');
    $("#lineCdd").html('<input type="text" id="lineCDD" name="lineCDD" value="' + LINE + '" hidden>');
    var tblLineBreakTime = $('#tblLineBreakTime').DataTable({
        "destroy": true,
        "ajax": {
            "type": "GET",
            "url": "../master/getSelectBreaktime",
            "dataSrc": 'data',
            "data": function (d) {
                d.LINE = LINE;
            },
        },
        "columns": [
            {
                "data": "sltc_line_cd"
            },
            {
                "data": "sltc_show_time"
            },
            {
                "data": "sltc_rec_time",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        // var WIPLAN = row.WI;
                        // var SEQPLAN = row.SEQ_NO;
                        if (row.sltc_rec_time == "") {
                            row = '<div>NO DATE</div>';
                        } else {
                            row = row.sltc_rec_time + ' Sec.';
                        }
                    }
                    return row;
                },

            },
            {
                "data": "sltc_status_flg",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.sltc_status_flg === '1') {
                            data_enable = "Enable";
                            style = "padding: 7px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                        } else if (row.sltc_status_flg === '0') {
                            data_enable = "Disable";
                            style = "padding: 7px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                        }
                        data = '<button style="' + style + '">' + data_enable + '</button>'
                    }
                    return data;
                },
            },
            {
                "data": "sltc_updated_date"
            },
            {
                "data": "fullname"
            },
            {
                "data": "sltc_line_cd",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.sltc_status_flg === '0') {
                            data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeStatusEnableLineBreakTime(' + row.sltc_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                        } else if (row.sltc_status_flg === '1') {
                            data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeStatusDisableLineBreakTime(' + row.sltc_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                            data += '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#mdlChangeBreakTime" onclick = ChangeBreakTimeMaster(' + row.sltc_id + '); style="margin-left: 5px;"><span class="tf-icons bx bx bxs-edit-alt" ></span></button>';
                        }
                    }
                    return data;
                },
            },
        ],
        "columnDefs": [
            {
                targets: 5,
                responsivePriority: 4,
                render: function (data, type, full, meta) {
                    var $user_img = full['sltc_updated_by'],
                        $name = full['sltc_updated_by'],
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
}
function updateLineMaster() {
    var lineID = $("#lineID").val();
    var anydesk = $("#anydesk").val();
    var newfa = $("#newfa").val();
    var picking = $("#picking").val();
    var qget = $("#qget").val();
    var spec = $("#spacial").val();
    var tagt = $("#tagtype").val();
    var tagis = $("#tagissue").val();
    var lossis = $("#lossfissue").val();
    var moldis = $("#moldissue").val();
    var lineconis = $("#lineconissue").val();
    var quantityis = $("#quantity").val();
    var manlimit = $("#manlimit").val();
    // alert(lineID+' '+anydesk+' '+newfa+' '+picking+' '+qget+' '+spec+' '+tagt+' '+tagis+' '+lossis+' '+moldis+' '+lineconis+' '+quantityis+' '+manlimit);
    var eng = /^([a-z0-9\. () - -  ])+$/i;
    if (anydesk == ' ') {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please enter your anydesk.',
        })
    } else if (eng.test(anydesk) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please check language of anydesk.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to updated line master.",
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
                    url: "../master/updateLineMaster",
                    data: {
                        lineID: lineID,
                        anydesk: anydesk,
                        newfa: newfa,
                        picking: picking,
                        qget: qget,
                        spec: spec,
                        tagt: tagt,
                        tagis: tagis,
                        lossis: lossis,
                        moldis: moldis,
                        lineconis: lineconis,
                        quantityis: quantityis,
                        manlimit: manlimit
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
                            $("#datatableLineMaster").DataTable().ajax.reload(null, false);
                            // $("#Modal_edit").modal('hide');
                        }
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
        })
    }
}
function issueBreaktime() {
    var inpLossCode = $("#inpLossCode").val();
    var inpBreakTime = $("#inpBreakTime").val();
    var inpAutoBreakTime = $("#inpAutoBreakTime").val();
    var linecd = $("#lineCDD").val();
    var eng = /^([a-z0-9\. () - -  ])+$/i;
    if (eng.test(inpAutoBreakTime) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please input number.',
        })
        $("#inpAutoBreakTime").val("");
    } else if (inpAutoBreakTime == "" || inpBreakTime == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please check detail.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to register break time.",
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
                    url: "../master/issueBreaktime",
                    data: {
                        linecd: linecd,
                        inpLossCode: inpLossCode,
                        inpBreakTime: inpBreakTime,
                        inpAutoBreakTime: inpAutoBreakTime,
                    },
                    success: function (data) {
                        if (data == 2) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                            $("#tblLineBreakTime").DataTable().ajax.reload(null, false);
                            $("#inpBreakTime").val("");
                            $("#inpAutoBreakTime").val("");
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully!',
                                text: 'Data break time duplicate ! Please check detail.',
                            })
                            $("#inpBreakTime").val("");
                            $("#inpAutoBreakTime").val("");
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
function changeStatusEnableLineBreakTime(breakID) {
    var breakID = breakID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable break time!",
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
                url: "../master/changeStatusEnableLineBreakTime",
                data: {
                    data: breakID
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
                    $("#tblLineBreakTime").DataTable().ajax.reload(null, false);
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
function changeStatusDisableLineBreakTime(breakID) {
    var breakID = breakID;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable line!",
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
                url: "../master/changeStatusDisableLineBreakTime",
                data: {
                    data: breakID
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
                    $("#tblLineBreakTime").DataTable().ajax.reload(null, false);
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
function ChangeBreakTimeMaster(id) {
    var id = id;
    $.ajax({
        type: "POST",
        url: "../master/selectChangeBreaktime",
        data: {
            data: id
        },
        dataType: 'json',
        success: function (data) {
            $.each(data, function (key, value) {
                // console.log(value);
                $("#inpBreakTimeEdit").val(value.sltc_show_time);
                $("#inpAutoBreakTimeEdit").val(value.sltc_rec_time);
                $("#inpBreaktimeidEdit").val(value.sltc_id);
                $("#inpBreaktimelineEdit").val(value.sltc_line_cd);
            })
        }
    });
}
function editBreaktimed() {
    var inpBreakTimeEdit = $("#inpBreakTimeEdit").val();
    var inpAutoBreakTimeEdit = $("#inpAutoBreakTimeEdit").val();
    var inpBreaktimeidEdit = $("#inpBreaktimeidEdit").val();
    var eng = /^([a-z0-9\. () - -  ])+$/i;
    if (eng.test(inpBreakTimeEdit) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please check language of break time.',
        })
    } else if (inpBreakTimeEdit == " ") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please enter break time.',
        })
    } else if (eng.test(inpAutoBreakTimeEdit) == false) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please check language of auto break time.',
        })
    } else if (inpAutoBreakTimeEdit == " ") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Please enter break time.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to updated break time.",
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
                    url: "<../master/updatedBreakTimeDetail",
                    data: {
                        inpBreaktimeidEdit: inpBreaktimeidEdit,
                        inpBreakTimeEdit: inpBreakTimeEdit,
                        inpAutoBreakTimeEdit: inpAutoBreakTimeEdit,
                    },
                    success: function (data) {
                        if (data == 2) {
                            Swal.fire(
                                'Successfully!',
                                'Your data has been updated.',
                                'success'
                            )
                            $("#tblLineBreakTime").DataTable().ajax.reload(null, false);
                            // $('#changeBreaktimee').modal('hide');
                        } else if (data == 5) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Data Duplicate',
                                text: 'Data break time duplicate ! Please check detail.',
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



function manageMenu(line) {
    var LINE = line;
    $.ajax({
        type: "POST",
        url: "../master/manageMenuApp",
        data: {
            data: LINE 
        },
        dataType: 'json',
        success: function (data) {
            // console.log(data);
            $("#lineCdSetting").val(LINE);
            $('select[name="selMenuApp"]').empty();
            
                $('select[name="selMenuApp"]').append('<option selected valued disabled>Please select Menu</option>');
                $('select[name="selMenuApp"]').append('<option value="1">Menu Defect</option>');
            
            // else {
            //     $('select[name="selMenuApp"]').append('<option>Please select Menu</option>');
                // $('select[name="selMenuApp"]').append('<option selected valued disabled value="1">Menu Defect</option>');
            // }
        }
    });
    $(document).ready(function () {
        var datatableLineMenuApp = $('#datatableLineMenuApp').DataTable({
            "destroy": true,
            "ajax": {
                "type": "POST",
                "url": "../master/selLineMenuApp",
                "data": function (d) {
                    d.lineCdSetting = LINE;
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
                "data": "dep_cd"
            },
            {
                "data": "mmc_line_cd"
            },
            {
                "data": "mmc_menug_id",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.mmc_menug_id == '1') {
                            data = "Menu Defect";
                            style = "padding: 6px 31px;border-radius: 5px;border: none;background: #3a799b;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                        } 
                        data = '<button style="' + style + '">' + data + '</button>'
                    }
                    return data;
                }
            },
            {
                "data": "mmc_status_flg",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.mmc_status_flg === '1') {
                            data = "Enable";
                            style = "padding: 6px 31px;border-radius: 5px;border: none;background: #1ECD97;color: #ffffff;cursor:unset;font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
    
                        } else if (row.mmc_status_flg === '0') {
                            data = "Disable";
                            style = "padding: 6px 31px;border-radius: 5px;border: none;background: #d25d5d;color: white;cursor:unset ; font-weight: 500;text-transform: unset;transition: background 0.4s ease-in-out;";
                        }
                        data = '<button style="' + style + '">' + data + '</button>'
                    }
                    return data;
                }
            },
            {
                "data": "mmc_status_flg",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        var line = row.mmc_line_cd;
                        if (row.mmc_status_flg == '0') {
                            data = '<button type="button" class="btn btn-icon btn-secondary" onclick="changeMenuStatusEnabled(' + row.mmc_id + ')"><span class="tf-icons bx bx-rotate-right"></span></button>';
                        } else if (row.mmc_status_flg == '1') {
                            data = '<button type="button" class="btn btn-icon btn-primary" onclick="changeMenuStatusDisabled(' + row.mmc_id + ')"><span class="tf-icons bx bx bx-key"></span></button>';
                        }
                    }
                    return data;
                }
            },
            ],
        });
        });
}
function changeMenuStatusEnabled(lineCD) {
    var lineCD = lineCD;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to enable menu line!",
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
                url: "../master/changeMenuStatusEnable",
                data: {
                    data: lineCD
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
                    $("#datatableLineMenuApp").DataTable().ajax.reload(null, false);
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
function changeMenuStatusDisabled(lineCD) {
    var lineCD = lineCD;
    // alert(lineCD);
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to disable menu line!",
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
                url: "../master/changeMenuStatusDisable",
                data: {
                    data: lineCD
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
                    $("#datatableLineMenuApp").DataTable().ajax.reload(null, false);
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
function insMenuApp () {
    var idMenu = $('#selMenuApp').val();
    var lineCdSetting = $('#lineCdSetting').val();
    // alert(idMenu);
    if ( idMenu == null ) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessful!',
            text: 'Incomplete information! Please select menu.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to setting menu app!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, set it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../master/insMenuApp",
                    data: {
                        idMenu: idMenu ,
                        lineCdSetting: lineCdSetting
                    },
                    success: function (data) {
                        // alert(data);
                        if ( data == 1 ) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $('#manageMenuApp').modal('hide');
                        } else if ( data == 2 ) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unseccessful!',
                                text: 'Duplicate Data Menu Line.',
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


