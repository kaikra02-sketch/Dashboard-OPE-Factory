
$(document).ready(function () {
    localStorage.clear();
    var line = $("#inpLineCD").val();
    var username = $("#inpUsername").val();
    var inpFullname = $("#inpFullname").val();
    var inpPosition = $("#inpPosition").val();
    const date = new Date();
    let day = date.getDate();
    let month = date.getMonth();
    let year = date.getFullYear();
    let currentDate = `${day}/${month}/${year}`;
    $.ajax({
        type: "POST",
        url: "../plan/selPlanPrint",
        dataSrc: "data",
        dataType: 'json',
        data: {
            inpDepartment: $("#inpDepartment").val(),
            inpLineCD: $("#inpLineCD").val()
        },
        cache: false,
        success: function (data) {
            console.log(data);
            no = 1;
            row = "";
            row =  '<div class="card">';
            row += '<div class="headDetail" style="padding: 1%;border: 2px solid grey;">';
            row += '<div class="row">';
            row += '<div class="col-sm-8">';
            row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">PRODUCTION INSTRUCTION - BRAKE ASSY</span>';
            row += '</div>';
            row += '<div class="col-sm-4" style="text-align:right;">';
            row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Printed By : ' + username + ' - ' + inpFullname + ' | ' + inpPosition + '</span>';
            row += '</div>';
            row += '</div>';
            row += '<div class="row">';
            row += '<div class="col-sm-4">';
            row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Line Code : ' + line + '</span>';
            row += '</div>';
            row += '<div class="col-sm-4" style="text-align:right;">';
            row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Page : 1/1</span>';
            row += '</div>';
            row += '<div class="col-sm-4" style="text-align:right;">';
            row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Printed Date : ' + currentDate + '</span>';
            row += '</div>';
            row += '</div>';
            row += '</div>';
            $.each(data, function (key, value) {
                row += '<div class="headDetail" style="padding: 1%;margin-top: -2px;border: 2px solid grey;">';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-1">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">PLAN ' + no + '</span>';
                row += '</div>';
                row += '<div class="col-sm-5">';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">WI NO.</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + value.WI + '</span>';
                row += '</div>';
                row += '</div>';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Part No.</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + value.ITEM_CD + '</span>';
                row += '</div>';
                row += '</div>';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Part Name</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + value.ITEM_NAME + '</span>';
                row += '</div>';
                row += '</div>';
                row += '</div>';
                row += '<div class="col-sm-3">';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Plan Date</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + value.plandate + '</span>';
                row += '</div>';
                row += '</div>';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                if (no.toString().length == 1) {
                    let seqNo = '00';
                    var seq = seqNo + no;
                } else {
                    let seqNo = '0';
                    var seq = seqNo + no;
                }
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Plan Seq</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + seq + '</span>';
                row += '</div>';
                row += '</div>';
                row += '<div class="row" style="">';
                row += '<div class="col-sm-12">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">Plan QTY</span> <span style="font-size:10px;color: #535353;font-weight: 600;">: ' + value.QTY + ' Pcs.</span>';
                row += '</div>';
                row += '</div>';
                row += '</div>';
                row += '<div class="col-sm-1" style="text-align:right;">';
                row += '<span style="font-size:10px;font-weight:600;color: #3b3b3b;">QR Scan </span>';
                row += '</div>';
                row += '<div class="col-sm-2" style="text-align:center;">';
                // if ( value.WI != '' ) {

                let digitItem = 25;
                let totalItem = 25 - value.ITEM_CD.toString().length;
                var digitItemCD = '';
                for (var i = 0; i < totalItem; i++) {
                    digitItemCD += ' ';
                }
                let itemCD = value.ITEM_CD + digitItemCD;
                let digitQty = 6;
                let totalQty = 6 - value.QTY.toString().length
                var digitPlanQty = '';
                for (var i = 0; i < totalQty; i++) {
                    digitPlanQty += '0';
                }
                let PlanQty = digitPlanQty + value.QTY;

                saxxx          
                var QRCode = 'SA' + itemCD + PlanQty + value.plandate + seq + line + value.plandate + seq + value.PLANT + value.WI;
                // alert(QRCode);
                // row += '<input type="text" value = "'+ totalItem +'">'
                // row += '<input type="text" value = "'+ QRCode +'">'
                row += '<img style="width:50%; height:90%;" src="https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=' + QRCode + '" title="Link to my Website" />';
                row += '</div>';
                row += '</div>';
                row += '</div>';
                // row += '<img style="width:50%; height:90%;" src="https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=' + QRCode + '" title="Link to my Website" />';
                no++;
            })

            row += '</div>';
            $("#shwDetailPrint").html(row);
            // setTimeout(() => {
            //     // var pdf = new BytescoutPDF();

                let htmlElement = document.getElementById('PDF');
                html2pdf().from(htmlElement).save('exported_file.pdf');


            //     // document.getElementById('exportButton').addEventListener('click', exportHTMLtoPDF);

            //     // var element = document.getElementById('GenPDF');
            //     // var opt = {
            //     //     margin: 0,
            //     //     // font:   10,
            //     //     filename:     ''+ line +'.pdf',
            //     //     image:        { type: 'jpeg', quality: 1},
            //     //     html2canvas:  { scale: 2 },
            //     //     jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait',precision: '12' }
            //     //   };
            //     // html2pdf().set(opt).from(element).save();

            //     // window.jsPDF = window.jspdf.jsPDF;
            //     // var docPDF = new jsPDF();
            //     // var elementHTML = document.querySelector("#GenPDF");
            //     // docPDF.html(elementHTML, {
            //     //     callback: function (docPDF) {
            //     //         docPDF.save('Plan Line :' + line + '.pdf');
            //     //     },
            //     //     x: 15,
            //     //     y: 15,
            //     //     width: '100%',
            //     //     windowWidth: '100%'
            //     // });
            //     //     window.print();
            // }, 1500)
        }
    })
})


