let selectedDate = '';
let selectedDep = '';
let selectedLine = '';
let isSearch = true;
$(document).ready(function () {
    localStorage.clear();
    selectedDate = $("#selProdDate").val();
    selectedDep = $("#selDepartment").val();
    // selectedLine = $("#selLineCode").val();
    var tblActualRealtime = $('#tblActualRealtime').DataTable({
        "ajax": {
            "url": "../production/getProoductionActualRealtime",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selectStartDate = selectedDate;
                d.selectDepartment = selectedDep;
                // d.selectLineCode = selectedLine;
            },
            "destroy": true,
            beforeSend: function () {
                if (isSearch) {
                    $(".wrapper").attr('style', 'display');
                }
            },
            error: function (request, status, error) {
                console.log('error', error);
            },
            complete: function () {
                if (isSearch) {
                    $(".wrapper").attr('style', 'display:none');
                }
                isSearch = false;
            },
        },
        "columns": [
            {
                "data": "LINE_CD"
            },
            {
                "data": "PLAN_DATE"
            },
            {
                "data": "ITEM_CD"
            },
            {
                "data": "PLAN_QTY"
            },
            {
                "data": "ACT_QTY"
            },
            {
                "data": "SEQ_NO" , 
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        if (row.SEQ_NO === '9999999') {
                            row = '<div></div>';
                        } else {
                            row = row.SEQ_NO;
                        }
                        data = row;
                    }
                    return data;
                },
            },
            {
                "data": "SHIFT_PRD"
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
                "data": "TRANSFER_FLG", 
                "render": function(data, type, row, meta) {
                    if (type === 'display') {
                        if (row.TRANSFER_FLG === '1') {
                            row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>Complete</span>'
                            // row = '<span class="button1" type="button" id="button-2" style="width: 75%;height: 2.5em;background: #fff;border-radius: 4px;padding: 5px;border: 0px solid #869dac;color: #000;"><p><span class="online_animation" style="width: 12px;height: 12px;background: #3fd38c;border-radius: 100%;margin-top: 0;right: 5px;position: relative;top: 1px;-webkit-animation: online 2s infinite;animation: online 2s infinite;"></span>Complete</p></button> ';
                        } else if (row.TRANSFER_FLG == "") {
                            
                            // row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;"></i>In Complete</span>';
                        } else {
                            // row = '';
                            row = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time-five" style="margin-top:-4px;"></i>In Complete</span>';
                        }
                        data = row;
                    }
                    return data;
                }, 
            },
        ], 
        "createdRow": function(row, data, dataIndex) {
            if (data["ITEM_CD"] == null) {
                $('td:eq(11)', row).css('background', 'rgb(192 231 204)'); 
                // $('td:eq(10)', row).css('display', 'none'); 
                $('td:eq(0)', row).css('font-weight', '600');
                $('td:eq(0)', row).css('font-size', '13px');
                $('td:eq(0)', row).css('color', '#2c2c2c');
                $('td:eq(3)', row).css('font-weight', '600');
                $('td:eq(3)', row).css('font-size', '14px');
                $('td:eq(3)', row).css('color', '#2c2c2c');
                $('td:eq(3)', row).css('font-weight', '600');
                $('td:eq(3)', row).css('font-size', '14px');
                $('td:eq(3)', row).css('background', 'rgb(192 231 204)');
                $('td:eq(3)', row).css('color', '#2c2c2c');
                $('td:eq(4)', row).css('font-weight', '600');
                $('td:eq(4)', row).css('font-size', '14px');
                $('td:eq(4)', row).css('background', 'rgb(151 220 172)');
                $('td:eq(4)', row).css('color', '#2c2c2c');
                // $('td:eq(9)', row).css('display', 'none');
                $('td:eq(5)', row).attr('colspan', 6);
                $('td:eq(6)', row).css('display', 'none');
                $('td:eq(7)', row).css('display', 'none');
                $('td:eq(8)', row).css('display', 'none');
                $('td:eq(9)', row).css('display', 'none');
                $('td:eq(10)', row).css('display', 'none');
                // $('td:eq(10)', row).css("color", "#ff000000");
                $(row).css("background-color", "rgb(240, 240, 240)");
                $(row).css("height", "40px");
                $(row).css("color", "black");
                $(row).css("font-size", "14px !important");
                $(row).css("font-weight", "600 !important");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
        });
        new $.fn.dataTable.FixedHeader(tblActualRealtime, {
            "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
            "zTop": 1001 // ระยะ z-index ของหัวข้อ
        });
});
async function exportActualProduction() {
    $(".wrapper").attr('style', 'display');
    var selectStartDate = $("#selStartDate").val();
    var selectEndDate = $("#selEndDate").val();
    var selectDepartment = $("#selDepartment").val();
    var selectLineCode = $("#selLineCode").val();
    const formData = new FormData();
    formData.append('selectStartDate', selectStartDate);
    formData.append('selectEndDate', selectEndDate);
    formData.append('selectDepartment', selectDepartment);
    formData.append('selectLineCode', selectLineCode);
    const response = await fetch(`http://192.168.161.207/excel_gen/report/Fa_detail`, {
        method: "POST",
        body: formData,
    })
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '');
    a.href = url;
    a.download = `FA_DETAIL_${selectStartDate}-${selectEndDate}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    $(".wrapper").attr('style', 'display:none');
}
$(document).ready(function () {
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

    $('#btnSearchActual').click(function (e) {
        isSearch = true;
        selectedDate = $("#selProdDate").val();
        selectedDep = $("#selDepartment").val();
        selectedLine = $("#selLineCode").val();

        // $('#tblActualRealtime').DataTable().clear().draw();
        $('#tblActualRealtime').DataTable().ajax.reload(null, false);
        return false;
    });

    setInterval(() => {
        // $('#tblActualRealtime').DataTable().clear().draw();
        $('#tblActualRealtime').DataTable().ajax.reload(null, false);
    }, 10000);
});


