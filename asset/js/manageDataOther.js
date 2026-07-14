$(document).ready(function () {
    localStorage.clear();
    $(".wrapper").attr('style', 'display:none');
    var tblActualAdjust = $('#tblActualAdjust').DataTable({
        // "lengthMenu": ['10', '100', '500', '9999'],
        "ajax": {
            "url": "../administrator/getProoductionActualAdjust",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selectStartDate = $("#selStartDate").val();
                d.selectEndDate = $("#selEndDate").val();
                d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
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
            "destroy": true,
        },
        "columns": [
            {
                "data": "LINE_CD"
            },
            {
                "data": "WORK_ODR_DLV_DATE"
            },
            {
                "data": "ITEM_CD"
            },
            {
                "data": "QTY"
            },
            {
                "data": "ACT"
            },
            {
                "data": "WI"
            },
            {
                "data": "STATUS",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.STATUS == 1 && row.PRD_COMP_FLG == 9) {
                            row = '<span class="badge bg-label-success me-1"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;" style="margin-top:-1px;"></i>Complete</span>';
                        } else if (row.STATUS == 0 && row.PRD_COMP_FLG == 0) {
                            row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-alarm-off" style="margin-top:-4px;" style="margin-top:-1px;"></i>NOT PRODUCTION</span>';
                        } else if (row.STATUS == 2 && row.PRD_COMP_FLG == 1) {
                            row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;" style="margin-top:-1px;"></i>Production</span>';
                        } else if (row.STATUS == 1 && row.PRD_COMP_FLG == 0) {
                            row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-alarm-off" style="margin-top:-4px;" style="margin-top:-1px;"></i>NOT PRODUCTION</span>';
                        } else if (row.STATUS == 1 && row.PRD_COMP_FLG == 1) {
                            row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;" style="margin-top:-1px;"></i>Production</span>';
                        } else if (row.STATUS == 5 && row.PRD_COMP_FLG == 9) {
                            row = '<span class="badge bg-label-dark me-1"><i class="menu-icon tf-icons bx bx-trash" style="margin-top:-4px;" style="margin-top:-1px;"></i>Deleted</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "WI",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        var WIPLAN = row.WI;
                        if (row.STATUS == 5 && row.PRD_COMP_FLG == 9) {
                            row = '<button type="button" class="btn btn-icon btn-secondary me-2" id="btnReturnPlan" onclick = changePlanReturn(' + WIPLAN + ');><span class="tf-icons bx bx-rotate-right" style="margin-top:-1px;"></span></button>';
                        } else if (row.STATUS == 0 && row.PRD_COMP_FLG == 0) {
                            row = '<button type="button" class="btn btn-icon btn-danger me-2" id="btnDeletePlan" data-bs-toggle="modal" data-bs-target="#mdlDeletePlan" onclick = manageDeletePlan(' + WIPLAN + '); ><span class="tf-icons bx bx-trash" style="margin-top:-1px;"></span></button>';
                        } else if (row.STATUS == 1 && row.PRD_COMP_FLG == 0) {
                            row = '<button type="button" class="btn btn-icon btn-danger me-2" id="btnDeletePlan" data-bs-toggle="modal" data-bs-target="#mdlDeletePlan" onclick = manageDeletePlan(' + WIPLAN + '); ><span class="tf-icons bx bx-trash" style="margin-top:-1px;"></span></button>';
                        } else if (row.STATUS == 2 && row.PRD_COMP_FLG == 1) {
                            row = '<button class="btn btn-icon btn-warning me-2" onclick= alert();><i class="tf-icons bx bx-x" style="margin-top:-1px;"></i></button>'
                        } else if (row.STATUS == 1 && row.PRD_COMP_FLG == 1) {
                            row = '<button class="btn btn-icon btn-warning me-2"><i class="tf-icons bx bx-x" style="margin-top:-1px;"></i></button>'
                        } else if (row.STATUS == 1 && row.PRD_COMP_FLG == 9) {
                            row = '<button type="button" class="btn btn-icon btn-success me-2" id="btnReturnAll" data-bs-toggle="modal" data-bs-target="#modalViewProduction" onclick = changePlanAll(' + WIPLAN + ');><span class="tf-icons bx bx-search-alt" style="margin-top:-1px;"></span></button>';
                        }
                    }
                    return row;
                },
            },
        ],
        
    });
    $.fn.dataTable.ext.errMode = 'throw';
    new $.fn.dataTable.FixedHeader(tblActualAdjust, {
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
                console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});
$('#btnSearchActualAdjust').click(function (e) {
    $('#tblActualAdjust').DataTable().clear().draw();
    $('#tblActualAdjust').DataTable().ajax.reload();
    return false;
});
function changePlanReturn(WI) {
    // alert(WI);
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to return plan!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, return it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../administrator/changePlanReturn",
                data: {
                    data: WI
                },
                dataType: 'json',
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
                    }
                    $("#tblActualAdjust").DataTable().ajax.reload(null, false);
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
function manageDeletePlan(wi) {
    $("#selDescription").val("");
    $('#wi').html('<input type="text" name="inpWi" id="inpWi" value="' + wi + '" hidden/>');
}
function deletePlanRecord() {
    if ($("#selDescription").val() == null) {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please select description.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to delete plan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, Delete it!',
            customClass: {
                confirmButton: 'btn btn-primary me-1',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.value) {
                $.ajax({
                    type: "POST",
                    url: "../plan/deletePlanProduction",
                    dataSrc: "data",
                    data: {
                        inpWi: $("#inpWi").val(),
                        selDescription: $("#selDescription").val(),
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
                        $("#mdlDeletePlan").modal('hide');
                        $("#tblActualAdjust").DataTable().ajax.reload(null, false);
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
function alert() {
    Swal.fire({
        title: 'Unsuccessfully!',
        text: 'Production plan is in production.',
        icon: 'warning',
        customClass: {
            confirmButton: 'btn btn-success'
        }
    });
}
function changePlanAll(WI) {
    var tblAcutalFA = $('#tblAcutalFA').DataTable({
        "destroy": true,
        "ajax": {
            "url": "../production/selActualFA",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = WI;
            },
        },
        "columns": [{
            "data": "LINE_CD"
        },
        {
            "data": "PLAN_DATE"
        },
        {
            "data": "ITEM_CD"
        },
        {
            "data": "SEQ_NO"
        },
        {
            "data": "PLAN_QTY"
        },
        {
            "data": "ACT_QTY"
        },
        {
            "data": "SHIFT_PRD"
        },
        {
            "data": "LOT_NO"
        },
        {
            "data": "PRD_ST_DATE"
        },
        {
            "data": "PRD_END_DATE"
        },
        {
            "data": "WI"
        },
        {
            "data": "WI",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    var WIPLAN = row.WI;
                    var SEQNOPLAN = row.SEQ_NO;
                    var LOTNOPLAN = row.LOT_NO;
                    row = '<button type="button" class="btn btn-icon btn-primary me-2" id="btnResetPlan" onclick = changePlanReset(\'' + WIPLAN + '\',\'' + SEQNOPLAN + '\',\'' + LOTNOPLAN + '\');><span class="tf-icons bx bx-checkbox-minus" style="margin-top:-1px;"></span></button>';
                }
                return row;
            },

        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["ITEM_CD"] === null) {
                $('td:eq(0)', row).attr('colspan', 4);
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(4)', row).css('background-color', '#9affbe');
                $('td:eq(5)', row).css('background-color', '#66f599');
                $('td:eq(6)', row).attr('colspan', 7);
                $('td:eq(7)', row).css('display', 'none');
                $('td:eq(8)', row).css('display', 'none');
                $('td:eq(9)', row).css('display', 'none');
                $('td:eq(10)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(0)', row).css('font-weight', '700');
                $('td:eq(4)', row).css('font-weight', '700');
                $('td:eq(5)', row).css('font-weight', '700');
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
function changePlanReset(wi, seq, lot) {
    Swal.fire({
        title: 'Are you sure?',
        text: "Reset WI : "+ wi +" Seq No : "+ seq + " Lot No : "+ lot +"",
        type: "input",
        showCancelButton: true,
        closeOnConfirm: false,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, reset it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },  
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "POST",
                url: "../administrator/changePlanReset",
                data: {
                    wi: wi ,
                    seq: seq ,
                    lot: lot 
                },
                dataType: 'json',
                success: function (data) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Successfully!',
                        text: 'Your data has been updated.',
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    });
                    // $("#mdlDeletePlan").modal('hide');
                    $("#tblAcutalFA").DataTable().ajax.reload(null, false);
                    $("#tblActualAdjust").DataTable().ajax.reload(null, false);
                    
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
// function changePlanAll(WI) {

// }