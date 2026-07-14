
$(document).ready(function () {
    localStorage.clear();
    var tblLineUpdate = $('#tblLineUpdate').DataTable({
        "ajax": {
            "url": "../administrator/selLineUpdateVersion",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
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
        "columns": [{
            "data": "NO"
        },
        {
            "data": "DEP"
        },
        {
            "data": "TOTALLINE"
        },
        {
            "data": "TOTALUPDATE"
        },
        {
            "data": "NOTUPDATE"
        },
        {
            "data": "PERCENTT",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    let number = row.PERCENTT;
                    let decimalPlaces = 2;
                    let roundedNumber = Math.round(number * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);
                    if ( roundedNumber == 100){
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>' + roundedNumber + ' %</span>'
                        // row = '<button style="background: #3dcc8b;color: white;width: 100%;height: 40px;border: 0px solid;font-size: 14px;font-weight: bolder;">' + roundedNumber + ' %</button>';
                        // $('td:eq(5)', row.PERCENTT).css('background', '#88ffa3');
                    } else {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + roundedNumber + ' %</span>'
                        // row =  '<button style="background: #f96200;color: white;width: 100%;height: 40px;border: 0px solid;font-size: 14px;font-weight: bolder;">' + roundedNumber + ' %</button>';
                    }
                }
                return row;
            },
        }, 
        {
            "data": "DEP",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                        row = '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalViewLine" onclick = selLineUpdated(\'' + row.DEP + '\'); style="margin-left: 5px;"><span class="tf-icons bx bx bx-search-alt"></span></button>';
                }
                return row;
            },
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
                console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });

    $.ajax({
        type: "POST",
        url: "../administrator/summaryTotalLine",
        data: {
            // data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            var row = '';
            $.each(data, function (key, value) {
                $.ajax({
                    type: "POST",
                    url: "../administrator/getVersion",
                    data: {
                        // data: $("#selDepartment").val()
                    },
                    "dataType": 'Json',
                    success: function (data) {
                        let notUpdate = value.Total_Line - data;
                        
                        let percent =  ( ( data * 100 ) / value.Total_Line ) ;
                        let number = percent;
                        let decimalPlaces = 2;
                        let roundedNumber = Math.round(number * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);
                        var row = '';
                        var rowNotUpdate = '';
                        var rowPercent = '';
                        row = '<small class="text-success fw-semibold" style="color: #2c2c2c !important;font-size: 25px;">' + data + '</small>'
                        rowNotUpdate += '<small class="text-success fw-semibold" style="color: #2c2c2c !important;font-size: 25px;">' + notUpdate + '</small>'
                        rowPercent += '<small class="text-success fw-semibold" style="color: #2c2c2c !important;font-size: 25px;">' + roundedNumber + '</small>'
                        $("#totalUpdate").html(row);
                        $("#notUpdate").html(rowNotUpdate);
                        $("#percent").html(rowPercent);
                    }
                })
                row = '<small class="text-success fw-semibold" style="color: #2c2c2c !important;font-size: 25px;">' + value.Total_Line + '</small>'
            })
            $("#totalLine").html(row);
        }
    })
    $.ajax({
        type: "POST",
        url: "../administrator/summaryTotalUpdate",
        data: {
            data: $("#selDepartment").val()
        },
        "dataType": 'Json',
        success: function (data) {
            var row = '';
            $.each(data, function (key, value) {
            })
        }
    })
});
function selLineUpdated (depCd) {
    // alert(depCd);
    var tblUpdateByLine = $('#tblUpdateByLine').DataTable({
        destroy: true,
        "ajax": {
            "url": "../administrator/selByLineUpdateVersion",
            "dataType": 'Json',
            "data": function (d) {
                d.depCd = depCd
            },
           
            searching: false,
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
            "data": "line_cd"
        },
        {
            "data": "version_name"
        },
        {
            "data": "version_name",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if ( row.version_id == 16){
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>SUCCESS</span>'
                    } else {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>NOT UPDATED</span>'
                    }
                }
                return row;
            },
        },
        {
            "data": "updated_date"
        },
        ],
    });
  
}
// tblUpdateByLine.destroy();





