K.keep=0;for(const f of K.files)try{K.fs.unlinkSync(f)}catch(e){}K.files=[];log(await K.tap('Somebody has begun',6));for(let i=0;i<5;i++){await W(1800);await K.shot()}log(await J());await K.ui();
