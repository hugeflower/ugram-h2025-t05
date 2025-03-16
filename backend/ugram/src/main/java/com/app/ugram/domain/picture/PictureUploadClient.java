package com.app.ugram.domain.picture;

import com.app.ugram.domain.utils.Url;

import java.io.IOException;

public interface PictureUploadClient {
    Url uploadPublicationPicture(PublicationPictureData file) throws IOException;
    void deletePublicationPicture(Url resourceUrl) throws IOException;
}
