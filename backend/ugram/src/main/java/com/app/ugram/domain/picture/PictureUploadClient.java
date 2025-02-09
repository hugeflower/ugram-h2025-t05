package com.app.ugram.domain.picture;

import com.app.ugram.domain.utils.Url;

public interface PictureUploadClient {
    Url uploadPicture(PictureFile file);
}
