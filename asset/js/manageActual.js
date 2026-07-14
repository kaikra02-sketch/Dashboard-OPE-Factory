$(document).ready(function () {
    localStorage.clear();
    var tblActual = $('#tblActual').DataTable({
        "lengthMenu": [10, 100, 500, 9999],
        "ajax": {
            "url": "../administrator/selProductionActualManage",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selEndDate = $("#selEndDate").val();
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
            "data": "pd"
        },
        {
            "data": "line_cd"
        },
        {
            "data": "wi_plan"
        },
        {
            "data": "WORK_ODR_DLV_DATE",
        },
        {
            "data": "ITEM_CD"
        },
        {
            "data": "QTY",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.act_qty_main == row.QTY && row.act_qty_detail == row.QTY) {
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + row.QTY + '</span>'
                    } else {
                        row = row.QTY;
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "act_qty_main",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.act_qty_main != row.QTY) {
                        row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;"></i>' + row.act_qty_main + '</span>';
                    } else if (row.act_qty_main == row.QTY && row.act_qty_main != row.act_qty_detail) {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + row.act_qty_main + '</span>';
                    } else {
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + row.act_qty_main + '</span>'
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "act_qty_detail",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.act_qty_detail != row.QTY) {
                        row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;"></i>' + row.act_qty_detail + '</span>';
                    } else if (row.act_qty_detail == row.QTY && row.act_qty_detail != row.act_qty_main) {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + row.act_qty_detail + '</span>';
                    } else {
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + row.act_qty_detail + '</span>'
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "wi_plan",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    // row = '<button style="color: #00ffbb;background: #698cf7;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_edit" onclick="get_all_date(\'' + row.wi_plan + '\',\'' + row.ITEM_CD + '\');"><i class="fa fa-search"></i></button>';
                    row = '<button type="button" class="btn btn-warning me-2" style="font-weight:700;" id="btnChangeActual" data-bs-toggle="modal" data-bs-target="#mdlChangeActual" onclick="changeActual(\'' + row.wi_plan + '\',\'' + row.ITEM_CD + '\',\'' + row.pd + '\',\'' + row.line_cd + '\',\'' + row.WORK_ODR_DLV_DATE + '\');"><span class="menu-icon tf-icons bx bxs-edit-alt" style="margin-top: -4px;"></span>Change Actual</button>'
                }
                return row;
            }
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblActual, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$('#btnSearchActual').click(function (e) {
    $('#tblActual').DataTable().clear().draw();
    $('#tblActual').DataTable().ajax.reload();
    return false;
});
function changeActual(WI, ITEM , PD , LINE , PLAN) {
    // alert(ITEM + '' + PD + '' + LINE + '' + PLAN );
    $("#detailPlan").html('<span style="font-weight: 700;color: #222d3c;">WI | <span style="color: #515151;font-weight: 600;"> ' + WI + ' </span> </span><span style="font-weight: 700;color: #222d3c;">&nbsp&nbspITEM CD | <span style="color: #515151;font-weight: 600;"> ' + ITEM + ' </span> </span>');
    var tblAcutalMain = $('#tblAcutalMain').DataTable({
        "orderCellsTop": false,
        "bFilter": true,
        "bSort": true,
        "excludedColumns": [1, 2, 3],
        "zeroIndexed": false, // or true
        "cache": false,
        "searching": false,
        "ordering": false,
        "paging": false,
        "info": false,
        "destroy": true,
        "ajax": {
            "type": "GET",
            "url": "../administrator/getDataActualMain",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = WI;
            },
        },
        "columns": [{
            "data": "line_cd"
        },
        {
            "data": "seq_no",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.seq_no == 999) {
                        row = '<div></div>';
                    } else {
                        row = row.seq_no;
                    }
                }
                return row;
            },
        },
        {
            "data": "lot_no",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.lot_no == 'ZZZ') {
                        row = '<div></div>';
                    } else {
                        row = row.lot_no;
                    }
                }
                return row;
            },
        },
        {
            "data": "plan_qty"
        },
        {
            "data": "act_qty"
        },
        {
            "data": "line_cd",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    var WIPLAN = row.wi;
                    var SEQPLAN = row.seq_no;
                    var SHIFT = row.shift_prd;
                    var LOT = row.lot_no;
                    if (row.line_cd === null) {
                        row = '<div></div>';
                    } else {
                        // row = '<button style="color: #00ffbb;background: #e04949;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;" type="button" onclick = resetZeroPlan(\'' + WIPLAN + '\',\'' + SEQPLAN + '\',\'' + SHIFT + '\',\'' + LOT + '\'); ><i class="fa fa-ban"></i></button>';
                        row = ' <button type="button" class="btn btn-icon btn-danger" onclick = resetZeroPlan(\'' + WIPLAN + '\',\'' + SEQPLAN + '\',\'' + SHIFT + '\',\'' + LOT + '\');><span class="tf-icons bx bx bx-folder-minus"></span></button>';
                    }

                }
                return row;
            },
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["line_cd"] === null) {
                $('td:eq(2)', row).css('font-weight', '700');
                $('td:eq(3)', row).css('font-weight', '700');
                $('td:eq(4)', row).css('font-weight', '700');
                $('td:eq(5)', row).css('font-weight', '700');
                $('td:eq(6)', row).css('font-weight', '700');
                $(row).css("background-color", "rgb(255 255 255)");
                $(row).css("height", "43px");
                $(row).css("color", "black");
                $(row).css("font-size", "15px !important");
                $(row).css("font-weight", "600 !important");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    var tblActualDetail = $('#tblActualDetail').DataTable({
        "orderCellsTop": false,
        "bFilter": true,
        "bSort": true,
        "excludedColumns": [1, 2, 3],
        "zeroIndexed": false, // or true
        "cache": false,
        "searching": false,
        "ordering": false,
        "paging": false,
        "info": false,
        "destroy": true,
        "ajax": {
            "type": "GET",
            "url": "../administrator/getDataActualDetail",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = WI;
                d.item = ITEM; 
                d.pd = PD;
                d.line = LINE;
                d.plan = PLAN;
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
            "data": "line_cd"
        },
        {
            "data": "seq_no",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.seq_no == 999) {
                        row = '<div></div>';
                    } else {
                        row = row.seq_no;
                    }
                }
                return row;
            },
        },
        {
            "data": "pwi_lot_no",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.pwi_lot_no == 'ZZZ') {
                        row = '<div></div>';
                    } else {
                        row = row.pwi_lot_no;
                    }
                }
                return row;
            },
        },
        {
            "data": "QTY"
        },
        {
            "data": "act_qty_detail"
        },
        {
            "data": "line_cd",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    var SEQPLAN = row.seq_no;
                    var ITEMCD = row.item_cd;
                    var PWIID = row.pwi_id;
                    if (row.line_cd === null) {
                        row = '<div></div>';
                    } else {
                        // row = '<button style="color: #00ffbb;background: #ffbf59;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;margin: 0px 7px;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;" type="button" data-bs-toggle="modal" data-bs-target="#ModalchangeActualDetail" onclick = changeActual(\'' + WI + '\',\'' + SEQPLAN + '\',\'' + ITEMCD + '\'); ><i class="fa fa-edit"></i></button>';
                        // row = '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" id="btnchangeActualDetail" data-bs-target="#mdlchangeActualDetail" onclick = changeActualDetail(\'' + WI + '\',\'' + SEQPLAN + '\',\'' + ITEMCD + '\');><span class="tf-icons bx bx bxs-edit-alt"></span></button>';
                        // row += '<button style="color: #00ffbb;background: #698cf7;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;" type="button" data-bs-toggle="modal" data-bs-target="#Modal_edit1" onclick = transferMainFa(\'' + WI + '\',\'' + SEQPLAN + '\',\'' + PWIID + '\'); ><i class="fa fa-exchange"></i></i></button>';
                        row = '<button type="button" class="btn btn-icon btn-primary" onclick = transferMainFa(\'' + WI + '\',\'' + SEQPLAN + '\',\'' + PWIID + '\');><span class="tf-icons bx bx bx-transfer"></span></button>';
                    }
                }
                return row;
            },
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["line_cd"] === null) {
                $('td:eq(2)', row).css('font-weight', '700');
                $('td:eq(3)', row).css('font-weight', '700');
                $('td:eq(4)', row).css('font-weight', '700');
                $('td:eq(5)', row).css('font-weight', '700');
                $('td:eq(6)', row).css('font-weight', '700');
                $(row).css("background-color", "rgb(255 255 255)");
                $(row).css("height", "43px");
                $(row).css("color", "black");
                $(row).css("font-size", "15px !important");
                $(row).css("font-weight", "600 !important");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
}
function resetZeroPlan(wi, seq, shift, lot) {
    var wi = wi;
    var seq = seq;
    var shift = shift;
    var lot = lot;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to reset actual 0.",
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
                url: "../administrator/resetActual",
                data: {
                    WI: wi,
                    SEQ: seq,
                    SHIFT: shift,
                    LOT: lot,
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
                        Swal.fire({
                            icon: 'success',
                            title: 'Successfully!',
                            text: 'Your data has been updated.',
                            customClass: {
                                confirmButton: 'btn btn-success'
                            }
                        });
                        $("#tblAcutalMain").DataTable().ajax.reload(null, false);
                        $("#tblActualDetail").DataTable().ajax.reload(null, false);
                        $("#tblActual").DataTable().ajax.reload(null, false);
                    } else {
                        Swal.fire(
                            'Unseccessful!',
                            'Update Actual error.',
                            'error'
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
function transferMainFa(wi, seq, pwi) {
    var WI = wi;
    var SEQ = seq;
    var PWI = pwi;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want transfer actual to main.",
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
                url: "../administrator/transferActualMainFa",
                data: {
                    WI: WI,
                    SEQ: SEQ,
                    PWI: PWI,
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
                        Swal.fire({
                            icon: 'success',
                            title: 'Successfully!',
                            text: 'Your data has been updated.',
                            customClass: {
                                confirmButton: 'btn btn-success'
                            }
                        });
                        $("#tblAcutalMain").DataTable().ajax.reload(null, false);
                        $("#tblActualDetail").DataTable().ajax.reload(null, false);
                        $("#tblActual").DataTable().ajax.reload(null, false);
                    } else {
                        Swal.fire(
                            'Unseccessful!',
                            'Update Actual error.',
                            'error'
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
function changeActualDetail(wi , seq ) {
    var tblAcutalDetailChange = $('#tblAcutalDetailChange').DataTable({
        "orderCellsTop": false,
        "bFilter": true,
        "bSort": true,
        "excludedColumns": [1, 2, 3],
        "zeroIndexed": false, // or true
        "cache": false,
        "searching": false,
        "ordering": false,
        "paging": false,
        "info": false,
        "destroy": true,
        "ajax": {
            "type": "GET",
            "url": "../administrator/changeDetailActual",
            "dataSrc": 'data',
            "data": function(d) {
                d.wi = wi;
                d.seq = seq;
            },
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
        "columns": [{
                "data": "pd"
            },
            {
                "data": "line_cd"
            },
            {
                "data": "seq_no",
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        if (row.seq_no == "") {
                            row = '<div></div>';
                        } else {
                            row = row.seq_no;
                        }
                    }
                    return row;
                },
            },
            {
                "data": "counter",
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        var count = row.counter;
                        if (row.seq_no == null) {
                            row = row.counter;
                        } else {
                            row = '<div id="idChangeDetail">';
                            row += '<input type="text" class="form-control" id="counterQty" name="counterQty" onchange=checkid(this.value) value="' + count + '">';
                            row += '</div>';
                        }
                    }
                    return row;
                },
            },
            {
                "data": "st_time"
            },
            {
                "data": "end_time"
            },
            {
                "data": "total",
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        var count = row.total;
                        if (row.total == 999) {
                            row = '<div></div>';
                        } else {
                            row = '<div id = "idChangeTotal">';
                            row += '<input type="text" class="form-control" id="totalCont" name="totalCont" onchange=checkidd(this.value) value="' + count + '">';
                            row += '</div>';
                        }
                    }
                    return row;
                },
            },
            {
                "data": "total",
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        var ID = row.id;
                        var COUNTER = row.counter;
                        var TOTAL = row.total;
                        if (row.total == 999) {
                            row = '<div></div>';
                        } else {
                            // row = '<button style="color: #00ffbb;background: #48c8be;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;" type="button" data-bs-toggle="modal" data-bs-target="#Modal_edit1" onclick = editChangeDetail(\'' + ID + '\',\'' + COUNTER + '\',\'' + TOTAL + '\'); ><i class="fa fa-save"></i></i></button>';
                            row = '<button type="button" class="btn btn-icon btn-success" onclick = editChangeDetail(\'' + ID + '\',\'' + COUNTER + '\',\'' + TOTAL + '\');><span class="tf-icons bx bx bxs-save"></span></button>';
                        }
                    }
                    return row;
                },
            },
        ],
        "createdRow": function(row, data, dataIndex) {
            if (data["seq_no"] == null) {
                $('td:eq(1)', row).css('font-weight', '600');
                $('td:eq(0)', row).css('font-size', '16px');
                $('td:eq(3)', row).css('font-weight', '600');
                $('td:eq(3)', row).css('font-size', '16px');
                $('td:eq(4)', row).css('font-weight', '600');
                $('td:eq(4)', row).css('font-size', '16px'); 
                $('td:eq(5)', row).css('font-weight', '600');
                $('td:eq(5)', row).css('font-size', '16px');
                $(row).css("height", "32px");
                $(row).css("color", "white");
                $(row).css("font-size", "13px");
                $(row).css("font-weight", "800");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
}
function editChangeDetail(id, counter, total) {
    var ID = id;
    var COUNTER = $("#counterQty").val();
    var TOTAL = $("#totalCont").val();
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to change actual detail.",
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
                url: "../administrator/changeActualDetailFa",
                data: {
                    ID: ID,
                    COUNTER: COUNTER,
                    TOTAL: TOTAL,
                },
                success: function(data) {
                    if (data == 1) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Successfully!',
                            text: 'Your data has been updated.',
                            customClass: {
                                confirmButton: 'btn btn-success'
                            }
                        });
                        $("#tblAcutalMain").DataTable().ajax.reload(null, false);
                        $("#tblActualDetail").DataTable().ajax.reload(null, false);
                        $("#tblActual").DataTable().ajax.reload(null, false);
                    } else {
                        Swal.fire(
                            'Unseccessful!',
                            'Update Actual error.',
                            'error'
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