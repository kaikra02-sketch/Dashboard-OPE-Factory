$(document).ready(function () {
    localStorage.clear();
    let i = 0;
    var tblTransactionProduction = $('#tblTransactionProduction').DataTable({
        "destroy": true,
        "lengthMenu": [10, 100, 500, 9999],
        "ajax": {
            "url": "../production/getProoductionTransaction",
            "dataType": 'Json',
            "data": function (d) {
                d.selectStartDate = $("#selStartDate").val();
                // d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
                d.selectShiftCode = $("#selShiftCode").val();
            },
            destroy: true,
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
            { "data": "pd" },
            { "data": "line_cd" },
            { "data": "wi_plan" },
            { "data": "item_cd" },
            { "data": "staff_no" },
            { "data": "seq_no" },
            {
                "data": "qty",
                "render": function (data, type, row, meta) {
                    // console.log(data)
                    if (type === 'display') {
                        //   console.log(row);
                        let sum = row.qty;
                        if (sum < 0) {
                            data = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + row.qty + '</span>'
                            // data = '<button style="max-width: 100%;width: 100%;margin-top: -15px;margin-bottom: -15px;height: 33px;color: white;background: #f36e6e;border: 0px solid;font-size: 13px;" class="cpc-atc-button6"  type="button">' + row.qty + '</button>';
                        } else if (sum > 1) {
                            data = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + row.qty + '</span>'
                            // data = '<button style="max-width: 100%;width: 100%;margin-top: -15px;margin-bottom: -15px;height: 33px;color: white;background: #89c7a3;border: 0px solid;font-size: 13px;" class="cpc-atc-button6"  type="button">' + row.qty + '</button>';
                        }
                    }
                    return data;
                }
            },
            { "data": "st_time" },
            { "data": "end_time" },
            { "data": "use_time" },
            {
                "data": "number_qty",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        
                        let total = 0;
                        let sum = row.qty;
                        if (sum < 0) {
                             total = Number(sum) + i;
                            data = total;
                            i = i + Number(sum);
                        } if (sum > 0) {
                            let totalDiff = Number(sum) - 1;
                             total = Number(sum) + i;
                            data = total;
                            i = i + Number(sum);
                        }
                    }
                    return data;
                }
            },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblTransactionProduction, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    // var table = $('#tblTransactionProduction').DataTable();
    
});
function exportActualTransaction() {
    var tab_text = "<table border='1px'><tr bgcolor=''>";
    var textRange;
    var j = 0;
    tab = document.getElementById('tblTransactionProduction'); // id of table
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
$('#btnSearchProductionDetail').click(function (e) {
    // $('#tblTransactionProduction').DataTable().clear().draw();
    // $('#tblTransactionProduction').DataTable().ajax.reload(null, false);
    // return false;
    let i = 0;
    var tblTransactionProduction = $('#tblTransactionProduction').DataTable({
        
        "destroy": true,
        "lengthMenu": ['10', '100', 500, 9999],
        "ajax": {
            "url": "../production/getProoductionTransaction",
            "dataType": 'Json',
            "data": function (d) {
                d.selectStartDate = $("#selStartDate").val();
                d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
                d.selectShiftCode = $("#selShiftCode").val();
            },
            destroy: true,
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
            { "data": "pd" },
            { "data": "line_cd" },
            { "data": "wi_plan" },
            { "data": "item_cd" },
            { "data": "staff_no" },
            { "data": "seq_no" },
            {
                "data": "qty",
                "render": function (data, type, row, meta) {
                    // console.log(data)
                    if (type === 'display') {
                        //   console.log(row);
                        let sum = row.qty;
                        if (sum < 0) {
                            data = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + row.qty + '</span>'
                            // data = '<button style="max-width: 100%;width: 100%;margin-top: -15px;margin-bottom: -15px;height: 33px;color: white;background: #f36e6e;border: 0px solid;font-size: 13px;" class="cpc-atc-button6"  type="button">' + row.qty + '</button>';
                        } else if (sum > 1) {
                            data = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + row.qty + '</span>'
                            // data = '<button style="max-width: 100%;width: 100%;margin-top: -15px;margin-bottom: -15px;height: 33px;color: white;background: #89c7a3;border: 0px solid;font-size: 13px;" class="cpc-atc-button6"  type="button">' + row.qty + '</button>';
                        }
                    }
                    return data;
                }
            },
            { "data": "st_time" },
            { "data": "end_time" },
            { "data": "use_time" },
            {
                "data": "number_qty",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        
                        let total = 0;
                        let sum = row.qty;
                        if (sum < 0) {
                             total = Number(sum) + i;
                            data = total;
                            i = i + Number(sum);
                        } if (sum > 0) {
                            let totalDiff = Number(sum) - 1;
                             total = Number(sum) + i;
                            data = total;
                            i = i + Number(sum);
                        }
                    }
                    return data;
                }
            },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblTransactionProduction, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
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
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});