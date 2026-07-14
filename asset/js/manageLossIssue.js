$(document).ready(function () {
    localStorage.clear();
    var tblIssueLoss = $('#tblIssueLoss').DataTable({
        "ajax": {
            "url": "../loss/selectProductionLossIssue",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selEndDate = $("#selEndDate").val();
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
            "data": "WI"
        },
        {
            "data": "WI",
            "render": function (data, type, row, meta) {
                var prdSeq = row.SEQ_NO;
                var prdLine = row.LINE_CD;
                let stDate = row.PRD_ST_DATE;
                let edDate = row.PRD_END_DATE;
                let prdStartDate = row.PSDD;
                let prdEndDate = row.PEDD;
                var prdShift = row.SHIFT_PRD;
                var prdLot = row.LOT_NO;
                if (row.ITEM_CD === null) {
                    return "";
                } else {
                    row = '<button type="button" class="btn btn-success me-2" style="font-weight:700;" id="btnAddLoss" data-bs-toggle="modal" data-bs-target="#mdlAddLoss" onclick = manageLossIssue(\'' + row.WI + '\',\'' + prdSeq + '\',\'' + stDate + '\',\'' + edDate + '\',\'' + prdShift + '\',\'' + prdStartDate + '\',\'' + prdEndDate + '\',\'' + prdLine + '\',\'' + prdLot + '\'); ><span class="menu-icon tf-icons bx bxs-alarm-add" style="margin-top: -4px;"></span>Issue</button>'
                    row += '<input type="text" id="seq_noo" name="seq_noo" value="' + prdSeq + '" hidden> ';
                    $("#shift_prdd").val(prdShift);
                    return row;
                }
            },
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblIssueLoss, {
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
})
$('#btnSearchProductionActual').click(function (e) {
    $('#tblIssueLoss').DataTable().clear().draw();
    $('#tblIssueLoss').DataTable().ajax.reload();
    return false;
});
function exportLossProduction() {
    var tab_text = "<table border='1px'><tr bgcolor=''>";
    var textRange;
    var j = 0;
    tab = document.getElementById('tblIssueLoss'); // id of table
    for (j = 0; j < tab.rows.length; j++) {
        tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";
    }
    tab_text = tab_text + "</table>";
    tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, ""); //remove if u want links in your table
    tab_text = tab_text.replace(/<img[^>]*>/gi, ""); // remove if u want images in your table
    tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params
    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE ");
    if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./)) // If Internet Explorer
    {
        txtArea1.document.open("txt/html", "replace");
        txtArea1.document.write(tab_text);
        txtArea1.document.close();
        txtArea1.focus();
        sa = txtArea1.document.execCommand("SaveAs", true, "Say Thanks to Sumit.xls");
    } else //other browser not tested on IE 11
        sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));
    return (sa);
}
function manageLossIssue(prdWi, prdSeq, stDate, edDate, prdShift, prdStartDate, prdEndDate, prdLine, prdLot) {
    $("#selLoss").val("");
    $("#selStartDateLoss").val("");
    $("#selStartTimeLoss").val("");
    $("#selEndDateLoss").val("");
    $("#selEndTimeLoss").val("");
    $(document).ready(function () {
        $.ajax({
            type: "POST",
            url: "../loss/selectLoss",
            dataType: 'json',
            cache: false,
            success: function (data) {
                // console.log(data);
                $('select[name="selLoss"]').empty();
                $.each(data, function (key, value) {
                    $('select[name="selLoss"]').append('<option value="' + value.id + '">' + value.loss_cd + ' : ' + value.description_en + '</option>');
                });
            }
        });
    });
    var prdShift = prdShift;
    var stDate = stDate;
    var edDate = edDate;
    var sbStartDate = stDate;
    var sbEndDate = edDate;
    var prdLot = prdLot;
    var prdWi = prdWi;
    var prdSeq = prdSeq;
    var prdLine = prdLine;
    var prdStartLoss = sbStartDate + " " + prdStartDate;
    var prdEndLoss = sbEndDate + " " + prdEndDate;
    $("#ipnWi").val(prdWi);
    $("#seq").html('<input type="text" class="form-control" id="inpSeq" name="inpSeq" value="' + prdSeq + '" hidden>');
    $("#shift").html('<input type="text" class="form-control" id="inpShift" name="inpShift" value="' + prdShift + '" hidden>');
    $("#lot").html('<input type="text" class="form-control" id="inpLot" name="inpLot" value="' + prdLot + '" hidden>');
    $("#detLoss").html('<i class="bx bxs-info-circle me-2" style="margin-top:-4px;margin-left: -14px;"></i></i><span>LINE CD : <span style="color: #0e386e;font-weight: 800;font-size: 16px;"> ' + prdLine + ' </span> </span> <span>&nbsp&nbsp WI : <span style="color: #0e386e;font-weight: 800;font-size: 16px;"> ' + prdWi + ' </span> </span> <span>&nbsp&nbsp SHIFT : <span style="color: #0e386e;font-weight: 800;font-size: 16px;"> ' + prdShift + ' </span> </span> <span>&nbsp&nbsp START DATE : <span style="color: #0e386e;font-weight: 800;font-size: 16px;"> ' + prdStartLoss + '</span> </span> <span>&nbsp&nbsp END DATE : <span style="color: #0e386e;font-weight: 800;font-size: 16px;"> ' + prdEndLoss + ' </span></span>');
    if (prdShift === 'Q') {
        var days = 0;
        var result = new Date(new Date(sbEndDate).setDate(new Date(sbEndDate).getDate() + days));
        $("#edDate").html('<input date-range-picker class="form-control date-picker" id="selEndDateLoss" name="selEndDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbEndDate + '" />');
        $("#stDate").html('<input date-range-picker class="form-control date-picker" id="selStartDateLoss" name="selStartDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbStartDate + '" />');
    } else if (prdShift === 'P') {
        var days = 1;
        var result = new Date(new Date(sbEndDate).setDate(new Date(sbEndDate).getDate() + days));
        $("#edDate").html('<input date-range-picker class="form-control date-picker" id="selEndDateLoss" name="selEndDateLoss" style="font-weight:700;" type="date" min="' + sbEndDate + '" max="' + sbEndDate + '" value="' + sbEndDate + '" />');
        $("#stDate").html('<input date-range-picker class="form-control date-picker" id="selStartDateLoss" name="selStartDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + sbEndDate + '" value="' + sbStartDate + '" />');
    } else if (prdShift === 'A') {
        var days = 1;
        var result = new Date(new Date(sbEndDate).setDate(new Date(sbEndDate).getDate() + days));
        $("#edDate").html('<input date-range-picker class="form-control date-picker" id="selEndDateLoss" name="selEndDateLoss" style="font-weight:700;" type="date" min="' + sbEndDate + '" max="' + sbEndDate + '" value="' + sbEndDate + '" />');
        $("#stDate").html('<input date-range-picker class="form-control date-picker" id="selStartDateLoss" name="selStartDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + sbEndDate + '" value="' + sbStartDate + '" />');
    } else if (prdShift === 'B') {
        var days = 0;
        var result = new Date(new Date(sbEndDate).setDate(new Date(sbEndDate).getDate() + days));
        $("#edDate").html('<input date-range-picker class="form-control date-picker" id="selEndDateLoss" name="selEndDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbEndDate + '" />');
        $("#stDate").html('<input date-range-picker class="form-control date-picker" id="selStartDateLoss" name="selStartDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbStartDate + '" />');
    } else if (prdShift === 'S') {
        var days = 0;
        var result = new Date(new Date(sbEndDate).setDate(new Date(sbEndDate).getDate() + days));
        $("#edDate").html('<input date-range-picker class="form-control date-picker" id="selEndDateLoss" name="selEndDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbEndDate + '" />');
        $("#stDate").html('<input date-range-picker class="form-control date-picker" id="selStartDateLoss" name="selStartDateLoss" style="font-weight:700;" type="date" min="' + sbStartDate + '" max="' + result.toISOString().substr(0, 10) + '" value="' + sbStartDate + '" />');
    }
    var tblSubProductionLoss = $('#tblSubProductionLoss').DataTable({
        destroy: true,
        "ajax": {
            "type": "GET",
            "url": "../loss/selectSubProductionLoss",
            "dataSrc": 'data',
            "data": function (d) {
                d.prdWi = prdWi;
                d.prdSeq = prdSeq;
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
            "data": "seq_no"
        },
        {
            "data": "shift_prd"
        },
        {
            "data": "loss_cd"
        },
        {
            "data": "loss_detail_EN",
            "render": function (data, type, row, meta) {
                let lengthed = 10;
                let detail = row.loss_detail_EN;
                row = '<td>' + detail + '</td>';
                return row;
            },
        },
        {
            "data": "start_loss"
        },
        {
            "data": "end_loss"
        },
        {
            "data": "loss_time"
        },
        {
            "data": "wi",
            "render": function (data, type, row, meta) {
                if (row.wi === '9999999999') {
                    row = '<div>Min.</div>';
                    return row;
                } else {
                    var prdSift = row.shift_prd;
                    var prdSeq = row.seq_no;
                    var id = row.id;
                    row = '<button type="button" id="btnReset" class="btn btn-danger me-2" style="font-weight:700;" onclick = cancelLoss(' + id + '); ><span class="tf-icons bx bxs-folder-minus me-1"style="margin-top:-4px;"></span>Cancel </button>';
                    return row;
                }
            },
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["loss_cd"] === null) {
                $('td:eq(0)', row).attr('colspan', 7);
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(4)', row).css('display', 'none');
                $('td:eq(5)', row).css('display', 'none');
                $('td:eq(6)', row).css('display', 'none');
                $('td:eq(0)', row).css('font-weight', '700');
                $('td:eq(7)', row).css('font-weight', '600');
                $('td:eq(7)', row).css('font-size', '15px');
                $('td:eq(7)', row).css('background', 'rgb(151 220 172)');
                $('td:eq(8)', row).css('font-weight', '600');
                $('td:eq(8)', row).css('font-size', '15px');
                $('td:eq(8)', row).css('background', 'rgb(192 231 204)');
                $(row).css("background-color", "rgb(249, 247, 247)");
                $(row).css("height", "40px");
                $(row).css("color", "black");
            }
        },
    });
}
$('#btnIssueLoss').click(function (e) {
    // alert($("#selLoss").val());
    // alert($("#selStartDateLoss").val());
    // alert($("#selStartTimeLoss").val());
    // alert($("#selEndDateLoss").val());
    // alert($("#selEndTimeLoss").val());
    // alert($("#ipnWi").val());
    // alert($("#inpShift").val());
    // alert($("#inpLot").val());
    // alert($("#inpSeq").val());
    event.preventDefault();
    if ($("#selLoss").val() == "" || $("#selStartDateLoss").val() == "" || $("#selStartTimeLoss").val() == "" || $("#selEndtDateLoss").val() == "" || $("#selEndTimeLoss").val() == "") {
        Swal.fire({
            icon: 'warning',
            title: 'Unsuccessfully!',
            text: 'Please fill in complete information.',
        })
    } else {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to issue loss!",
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
                    url: "../loss/issueLossTime",
                    data: {
                        selLoss: $("#selLoss").val(),
                        selStartDateLoss: $("#selStartDateLoss").val(),
                        selStartTimeLoss: $("#selStartTimeLoss").val(),
                        selEndDateLoss: $("#selEndDateLoss").val(),
                        selEndTimeLoss: $("#selEndTimeLoss").val(),
                        ipnWi: $("#ipnWi").val(),
                        inpShift: $("#inpShift").val(),
                        inpLot: $("#inpLot").val(),
                        inpSeq: $("#inpSeq").val()
                    },
                    cache: false,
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
                        // alert(data);
                        if (data == 1) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully!',
                                text: 'Loss time is double.',
                            })
                        } else if (data == 2) {
                            Swal.fire({
                                icon: 'warning',
                                title: 'Unsuccessfully',
                                text: 'Data loss time does not match shift!',
                            })
                        } else if (data == 9) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Successfully!',
                                text: 'Your data has been updated.',
                                customClass: {
                                    confirmButton: 'btn btn-success'
                                }
                            });
                            $("#tblSubProductionLoss").DataTable().ajax.reload(null, false);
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
        });
    }
});
function cancelLoss(id) {
    var id = id;
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to delete loss!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
        customClass: {
            confirmButton: 'btn btn-primary me-1',
            cancelButton: 'btn btn-label-secondary'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.value) {
            $.ajax({
                type: "GET",
                url: "../loss/cancelLoss",
                data: {
                    id: id
                },
                cache: false,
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
                    $("#tblSubProductionLoss").DataTable().ajax.reload(null, false);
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


